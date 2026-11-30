import { createHmac } from 'node:crypto'
import { afterEach, describe, expect, it, vi } from 'vitest'

type Call = { table: string; op: string; values?: unknown }

function fakeService(capiSentAt: string | null): { calls: Call[]; client: { from: (t: string) => unknown } } {
  const calls: Call[] = []
  const from = (table: string): unknown => {
    const call: Call = { table, op: 'select' }
    calls.push(call)
    const result = (): { data: unknown; error: null } => ({ data: call.op === 'select' ? (capiSentAt === null ? null : { capi_sent_at: capiSentAt }) : null, error: null })
    const b: Record<string, unknown> = {
      select: () => b,
      eq: () => b,
      upsert: (v: unknown) => ((call.op = 'upsert'), (call.values = v), b),
      update: (v: unknown) => ((call.op = 'update'), (call.values = v), b),
      maybeSingle: () => Promise.resolve(result()),
      then: (f: (r: unknown) => unknown) => Promise.resolve(result()).then(f),
    }
    return b
  }
  return { calls, client: { from } }
}

async function post(body: unknown, opts: { goodSignature?: boolean; capiSentAt?: string | null } = {}): Promise<{ status: number; calls: Call[]; capi: unknown[] }> {
  const { calls, client } = fakeService(opts.capiSentAt ?? null)
  const capi: unknown[] = []
  vi.resetModules()
  vi.stubEnv('RAZORPAY_V4_WEBHOOK_SECRET', 'secret')
  vi.doMock('@/lib/supabase/service', () => ({ createServiceClient: () => client }))
  vi.doMock('@/lib/analytics/metaCapi', () => ({ hasMetaCapi: () => true, sendMetaCapiEvent: (e: unknown) => (capi.push(e), Promise.resolve()) }))
  vi.doMock('@/lib/rateLimit', () => ({ checkRateLimit: () => ({ allowed: true, retryAfterMs: 0 }), getClientIp: () => Promise.resolve('1.1.1.1') }))
  const { POST } = await import('./route')
  const raw = JSON.stringify(body)
  const signature = opts.goodSignature === false ? 'bad' : createHmac('sha256', 'secret').update(raw).digest('hex')
  const response = await POST(new Request('https://example.com/api/razorpay/v4-webhook', { method: 'POST', headers: { 'x-razorpay-signature': signature }, body: raw }) as never)
  return { status: response.status, calls, capi }
}

const captured = (amount: number, description: string | null = null): unknown => ({
  event: 'payment.captured',
  payload: { payment: { entity: { id: 'pay_TEST123456', amount, currency: 'INR', status: 'captured', description, contact: '+919999999999', notes: {} } } },
})

afterEach(() => vi.unstubAllEnvs())

describe('v4 Razorpay webhook', () => {
  it('rejects a bad signature', async () => {
    const { status, capi } = await post(captured(99900, 'Intuition Lab'), { goodSignature: false })
    expect(status).toBe(400)
    expect(capi).toHaveLength(0)
  })

  it('sends a CAPI Purchase with the real amount and event_id = payment id', async () => {
    const { status, capi, calls } = await post(captured(99900, 'Intuition Lab — 3 evenings'))
    expect(status).toBe(200)
    expect(capi).toEqual([expect.objectContaining({ eventName: 'Purchase', eventId: 'pay_TEST123456', customData: { value: 999, currency: 'INR', content_name: 'Intuition Lab' } })])
    expect(calls.some((c) => c.table === 'v4_payments' && c.op === 'upsert')).toBe(true)
  })

  it('counts the ₹500 first part and the 21-day tiers by amount alone', async () => {
    expect((await post(captured(50000))).capi).toEqual([expect.objectContaining({ customData: expect.objectContaining({ value: 500 }) })])
    expect((await post(captured(999900))).capi).toEqual([expect.objectContaining({ customData: expect.objectContaining({ value: 9999 }) })])
  })

  it('ignores ₹999 / ₹3,999 payments of other products (page text does not name a v4 program)', async () => {
    expect((await post(captured(99900, 'Sharp Brain'))).capi).toHaveLength(0)
    expect((await post(captured(399900, null))).capi).toHaveLength(0)
  })

  it('does not send the same Purchase twice when Razorpay retries', async () => {
    expect((await post(captured(699900), { capiSentAt: '2026-12-01T00:00:00Z' })).capi).toHaveLength(0)
  })
})
