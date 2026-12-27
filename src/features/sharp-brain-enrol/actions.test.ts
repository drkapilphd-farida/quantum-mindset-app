import { afterEach, describe, expect, it, vi } from 'vitest'

const ist = (iso: string): number => new Date(`${iso}+05:30`).getTime()
const OFFER_ID = '7f0c2f5e-9a51-4c43-9d8a-2a9c4b1f0e11'

type Offer = { id: string; whatsapp_number: string; expires_at: string; redeemed_at: string | null }

// The early-bird / regular engine is tested with a two-price, monthly-batch fixture
// (₹9,999 regular, ₹8,999 early-bird, batches on the 15th and 25th). The real config is
// one flat ₹9,999 with one fixed batch since Dec 2026 — see "the real offer" at the bottom.
function mockTwoPriceConfig(): void {
  vi.doMock('@/config/site.config', async (importOriginal) => {
    const original = await importOriginal<typeof import('@/config/site.config')>()
    return { ...original, sharpBrainEnrolment: { ...original.sharpBrainEnrolment, regularInr: 9999, earlyBirdInr: 8999, floorInr: 8999, fixedStarts: [] } }
  })
}

async function load(options: { api: boolean; offer?: Offer | null; realConfig?: boolean }): Promise<{ actions: typeof import('./actions'); created: unknown[] }> {
  const created: unknown[] = []
  vi.resetModules()
  if (options.realConfig === true) vi.doUnmock('@/config/site.config')
  else mockTwoPriceConfig()
  vi.stubEnv('VERCEL_ENV', 'preview')
  vi.doMock('@/lib/rateLimit', () => ({ checkRateLimit: () => ({ allowed: true, retryAfterMs: 0 }), getClientIp: () => Promise.resolve('1.1.1.1') }))
  vi.doMock('@/lib/razorpay/paymentLinksApi', () => ({
    hasPaymentLinksApi: () => options.api,
    createPaymentLink: (input: unknown) => {
      created.push(input)
      return Promise.resolve({ ok: true, id: 'plink_new', url: 'https://rzp.io/rzp/NEW' })
    },
  }))
  vi.doMock('@/lib/supabase/service', () => ({
    createServiceClient: () => ({
      from: () => {
        const b: Record<string, unknown> = { select: () => b, eq: () => b, maybeSingle: () => Promise.resolve({ data: options.offer ?? null, error: null }) }
        return b
      },
    }),
  }))
  return { actions: await import('./actions'), created }
}

describe('startSharpBrainCheckout', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('creates an early-bird link that expires at the early-bird deadline, with batch and offer in the notes', async () => {
    const { actions, created } = await load({ api: true })
    const result = await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', simulateNow: '2026-10-05T10:00:00+05:30' })
    expect(result).toEqual({ ok: true, url: 'https://rzp.io/rzp/NEW' })
    expect(created[0]).toMatchObject({
      amountInr: 8999,
      expireAtMs: ist('2026-10-11T00:00:00'),
      notes: { program: 'sharp_brain_30', batch: '2026-10-15', offer: 'earlybird' },
      customerEmail: 'buyer@example.com',
    })
  })

  it('needs a valid email (sent to Razorpay so the payment can be matched to an account)', async () => {
    const { actions, created } = await load({ api: true })
    expect(await actions.startSharpBrainCheckout({ batch: '2026-10-15', email: 'not-an-email', simulateNow: '2026-10-05T10:00:00+05:30' })).toEqual({ ok: false, reason: 'invalid_email' })
    expect(await actions.startSharpBrainCheckout({ batch: '2026-10-15', simulateNow: '2026-10-05T10:00:00+05:30' })).toEqual({ ok: false, reason: 'invalid_email' })
    expect(created).toHaveLength(0)
  })

  it('charges the regular price after the deadline', async () => {
    const { actions, created } = await load({ api: true })
    await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', simulateNow: '2026-10-12T10:00:00+05:30' })
    expect(created[0]).toMatchObject({ amountInr: 9999, notes: { offer: 'regular' } })
  })

  it('prices each batch separately: the 25th batch is still early-bird on the 12th', async () => {
    const { actions, created } = await load({ api: true })
    await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-25', simulateNow: '2026-10-12T10:00:00+05:30' })
    expect(created[0]).toMatchObject({ amountInr: 8999, notes: { offer: 'earlybird', batch: '2026-10-25' } })
  })

  it('refuses a batch that is not one of the next two', async () => {
    const { actions, created } = await load({ api: true })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-11-25', simulateNow: '2026-10-05T10:00:00+05:30' })).toEqual({ ok: false, reason: 'batch_closed' })
    expect(created).toHaveLength(0)
  })

  it('applies an active test offer: ₹8,999, phone prefilled, link expires with the offer', async () => {
    const expires = '2026-10-14T04:30:00.000Z'
    const { actions, created } = await load({ api: true, offer: { id: OFFER_ID, whatsapp_number: '919876543210', expires_at: expires, redeemed_at: null } })
    await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', offerId: OFFER_ID, simulateNow: '2026-10-12T10:00:00+05:30' })
    expect(created[0]).toMatchObject({
      amountInr: 8999,
      customerContact: '919876543210',
      expireAtMs: Date.parse(expires),
      notes: { offer: 'test1000', offer_id: OFFER_ID },
    })
  })

  it('ignores an expired or used test offer', async () => {
    const used = { id: OFFER_ID, whatsapp_number: '919876543210', expires_at: '2026-10-14T04:30:00.000Z', redeemed_at: '2026-10-12T05:00:00.000Z' }
    const { actions, created } = await load({ api: true, offer: used })
    await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', offerId: OFFER_ID, simulateNow: '2026-10-12T10:00:00+05:30' })
    expect(created[0]).toMatchObject({ amountInr: 9999, notes: { offer: 'regular' } })

    const expired = { ...used, redeemed_at: null }
    const second = await load({ api: true, offer: expired })
    await second.actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', offerId: OFFER_ID, simulateNow: '2026-10-14T10:00:01+05:30' })
    expect(second.created[0]).toMatchObject({ amountInr: 9999 })
  })

  it('without API keys the checkout is unavailable — the old fixed ₹8,999 link is never offered', async () => {
    const { actions, created } = await load({ api: false })
    for (const at of ['2026-10-12T10:00:00+05:30', '2026-10-05T10:00:00+05:30']) {
      expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', simulateNow: at })).toEqual({ ok: false, reason: 'unavailable' })
    }
    expect(created).toHaveLength(0)
  })
})

describe('startSharpBrainCheckout — Self-paced is retired', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('refuses a new self-paced checkout, with or without API keys, and never creates a link', async () => {
    for (const api of [true, false]) {
      const { actions, created } = await load({ api })
      expect(await actions.startSharpBrainCheckout({ plan: 'self_paced', email: 'self@example.com', name: 'Meera' })).toEqual({ ok: false, reason: 'unavailable' })
      expect(created).toHaveLength(0)
    }
  })

  it('the live checkout is unchanged: still the batch price, marked plan live', async () => {
    const { actions, created } = await load({ api: true })
    await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2026-10-15', simulateNow: '2026-10-12T10:00:00+05:30' })
    expect(created[0]).toMatchObject({ amountInr: 9999, notes: { program: 'sharp_brain_30', plan: 'live', batch: '2026-10-15', offer: 'regular' } })
  })

  it('a live checkout without a batch is refused (never silently charged)', async () => {
    const { actions, created } = await load({ api: true })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com' })).toEqual({ ok: false, reason: 'batch_closed' })
    expect(created).toHaveLength(0)
  })
})

describe('the real offer (Dec 2026): ₹9,999, one batch from 9 January 2027', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('charges exactly ₹9,999, no discount, for the 2027-01-09 batch, with the batch in the notes', async () => {
    const { actions, created } = await load({ api: true, realConfig: true })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2027-01-09', simulateNow: '2026-12-28T10:00:00+05:30' })).toEqual({ ok: true, url: 'https://rzp.io/rzp/NEW' })
    expect(created[0]).toMatchObject({ amountInr: 9999, notes: { program: 'sharp_brain_30', plan: 'live', batch: '2027-01-09', offer: 'regular' } })
  })

  it('refuses any other batch date, and a test-offer discount never lowers the price below ₹9,999', async () => {
    const { actions, created } = await load({ api: true, realConfig: true })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2027-01-15', simulateNow: '2026-12-28T10:00:00+05:30' })).toEqual({ ok: false, reason: 'batch_closed' })
    expect(created).toHaveLength(0)
    const offer = { id: OFFER_ID, whatsapp_number: '919876543210', expires_at: '2027-01-05T04:30:00.000Z', redeemed_at: null }
    const withOffer = await load({ api: true, realConfig: true, offer })
    await withOffer.actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2027-01-09', offerId: OFFER_ID, simulateNow: '2026-12-28T10:00:00+05:30' })
    expect((withOffer.created[0] as { amountInr: number }).amountInr).toBeGreaterThanOrEqual(9999)
  })

  it('stays open through the second class day, then closes', async () => {
    const { actions } = await load({ api: true, realConfig: true })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2027-01-09', simulateNow: '2027-01-10T20:00:00+05:30' })).toEqual({ ok: true, url: 'https://rzp.io/rzp/NEW' })
    expect(await actions.startSharpBrainCheckout({ email: 'Buyer@Example.com', batch: '2027-01-09', simulateNow: '2027-01-11T00:00:01+05:30' })).toEqual({ ok: false, reason: 'batch_closed' })
  })
})

describe('UTM kept to checkout (Brain Unlock)', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('puts the visit’s utm_* tags and the page section into the Razorpay notes', async () => {
    const { actions, created } = await load({ api: true })
    const utm = { utm_source: 'meta', utm_medium: 'whatsapp', utm_campaign: 'sb_free_test_en', other: 'ignored' }
    await actions.startSharpBrainCheckout({ email: 'a@b.co', batch: '2026-10-15', simulateNow: '2026-10-05T10:00:00+05:30', utm, from: 'brain_unlock_live' })
    expect(created[0]).toMatchObject({ notes: { program: 'sharp_brain_30', plan: 'live', utm_source: 'meta', utm_medium: 'whatsapp', utm_campaign: 'sb_free_test_en', checkout_from: 'brain_unlock_live' } })
    expect((created[0] as { notes: Record<string, string> }).notes).not.toHaveProperty('other')
  })

  it('without UTM the notes carry only the program, plan, batch and offer', async () => {
    const { actions, created } = await load({ api: true })
    await actions.startSharpBrainCheckout({ email: 'a@b.co', batch: '2026-10-15', simulateNow: '2026-10-12T10:00:00+05:30' })
    expect((created[0] as { notes: Record<string, string> }).notes).toEqual({ program: 'sharp_brain_30', plan: 'live', batch: '2026-10-15', offer: 'regular' })
  })
})
