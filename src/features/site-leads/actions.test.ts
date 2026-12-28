import { afterEach, describe, expect, it, vi } from 'vitest'

type Inserted = { table: string; row: Record<string, unknown> }

async function load(opts: { insertError?: boolean; allowed?: boolean } = {}) {
  vi.resetModules()
  const inserted: Inserted[] = []
  const emailed: unknown[] = []
  const afterTasks: (() => Promise<void>)[] = []
  vi.doMock('next/server', () => ({ after: (fn: () => Promise<void>) => afterTasks.push(fn) }))
  vi.doMock('@/lib/rateLimit', () => ({
    checkRateLimit: () => (opts.allowed === false ? { allowed: false, retryAfterMs: 1000 } : { allowed: true }),
    getClientIp: () => Promise.resolve('1.1.1.1'),
  }))
  vi.doMock('./email', () => ({
    seatLeadEmail: (l: unknown) => l,
    offlineLeadEmail: (l: unknown) => l,
    lonavalaLeadEmail: (l: unknown) => l,
    kundaliLeadEmail: (l: unknown) => l,
    sendSiteLeadNotification: (m: unknown) => (emailed.push(m), Promise.resolve(true)),
  }))
  const table = (name: string) => ({
    insert: (row: Record<string, unknown>) => {
      inserted.push({ table: name, row })
      return Promise.resolve({ error: opts.insertError === true ? { code: '42501', message: 'rls' } : null })
    },
  })
  // The form uses the visitor's own (anon) client: RLS applies. Only the event log uses the service role.
  vi.doMock('@/lib/supabase/server', () => ({ createClient: () => Promise.resolve({ from: table }) }))
  vi.doMock('@/lib/supabase/service', () => ({ createServiceClient: () => ({ from: table }) }))
  const actions = await import('./actions')
  return { ...actions, inserted, emailed, afterTasks }
}

afterEach(() => vi.resetModules())

const seat = { name: 'Asha Rao', phone: '98765 43210', source: 'hero', lang: 'hi', page: '/hi', batch: '7–10 जनवरी', utm: { utm_source: 'meta' }, website: '' }
const offline = { name: 'Ravi', phone: '+91 98765 43210', city: 'Pune', consent: true, lang: 'en', page: '/offline', website: '' }

const kundali = { name: 'Asha Rao', phone: '9876543210', concern: 'paisa', consent: true, lang: 'hi', page: '/hi/mind-kundali', website: '' }

describe('submitKundaliLead', () => {
  it('saves the number, concern and consent, told apart by its source', async () => {
    const t = await load()
    expect(await t.submitKundaliLead(kundali)).toEqual({ success: true })
    expect(t.inserted[0]?.row).toMatchObject({ kind: 'seat', source: 'mind-kundali', phone: '+919876543210', batch: 'Money', consent: true, lang: 'hi' })
    await Promise.all(t.afterTasks.map((f) => f()))
    expect(t.emailed).toHaveLength(1)
  })
  it('never keeps birth details, even if they are sent', async () => {
    const t = await load()
    await t.submitKundaliLead({ ...kundali, d: '14', m: '8', y: '1990', place: 'Farida Banger' })
    expect(JSON.stringify(t.inserted[0]?.row)).not.toMatch(/1990|Farida/)
  })
  it('rejects a bad number and an unknown concern', async () => {
    const t = await load()
    expect(await t.submitKundaliLead({ ...kundali, phone: '123' })).toEqual({ success: false, field: 'phone' })
    expect(await t.submitKundaliLead({ ...kundali, concern: 'x' })).toEqual({ success: false, field: 'generic' })
    expect(t.inserted).toHaveLength(0)
  })
})

describe('submitSeatLead', () => {
  it('saves name and WhatsApp number (normalised) and emails Dr. Kapil after the response', async () => {
    const t = await load()
    expect(await t.submitSeatLead(seat)).toEqual({ success: true })
    expect(t.inserted).toHaveLength(1)
    expect(t.inserted[0]?.table).toBe('site_leads')
    expect(t.inserted[0]?.row).toMatchObject({ kind: 'seat', name: 'Asha Rao', phone: '+919876543210', source: 'hero', lang: 'hi', utm_source: 'meta', consent: false })
    await Promise.all(t.afterTasks.map((f) => f()))
    expect(t.emailed).toHaveLength(1)
  })
  it('rejects a bad number or a missing name, saving nothing', async () => {
    const t = await load()
    expect(await t.submitSeatLead({ ...seat, phone: '12345' })).toEqual({ success: false, field: 'phone' })
    expect(await t.submitSeatLead({ ...seat, name: '' })).toEqual({ success: false, field: 'name' })
    expect(t.inserted).toHaveLength(0)
  })
  it('a filled honeypot pretends success and saves nothing', async () => {
    const t = await load()
    expect(await t.submitSeatLead({ ...seat, website: 'http://spam' })).toEqual({ success: true })
    expect(t.inserted).toHaveLength(0)
  })
  it('too many requests from one address are refused', async () => {
    const t = await load({ allowed: false })
    expect(await t.submitSeatLead(seat)).toEqual({ success: false, field: 'generic' })
    expect(t.inserted).toHaveLength(0)
  })
  it('a database error is reported, not hidden', async () => {
    const t = await load({ insertError: true })
    expect(await t.submitSeatLead(seat)).toEqual({ success: false, field: 'generic' })
    expect(t.emailed).toHaveLength(0)
  })
})

describe('submitOfflineLead', () => {
  it('needs the city and the consent', async () => {
    const t = await load()
    expect(await t.submitOfflineLead({ ...offline, consent: false })).toEqual({ success: false, field: 'consent' })
    expect(await t.submitOfflineLead({ ...offline, city: '' })).toEqual({ success: false, field: 'city' })
    expect(t.inserted).toHaveLength(0)
  })
  it('saves an offline lead with its city and consent', async () => {
    const t = await load()
    expect(await t.submitOfflineLead(offline)).toEqual({ success: true })
    expect(t.inserted[0]?.row).toMatchObject({ kind: 'offline', city: 'Pune', consent: true, phone: '+919876543210' })
  })
})

describe('logSiteEvent', () => {
  const ev = { sessionId: 'abcdefgh1234', event: 'visit', page: '/hi', lang: 'hi' }
  it('stores the step with no name or number', async () => {
    const t = await load()
    await t.logSiteEvent({ ...ev, name: 'Asha', phone: '9876543210' })
    expect(t.inserted[0]?.table).toBe('site_events')
    expect(JSON.stringify(t.inserted[0]?.row)).not.toMatch(/Asha|9876543210/)
    expect(t.inserted[0]?.row).toMatchObject({ session_id: 'abcdefgh1234', event: 'visit', page: '/hi' })
  })
  it('ignores an unknown event or page and never throws', async () => {
    const t = await load()
    await t.logSiteEvent({ ...ev, event: 'hack' })
    await t.logSiteEvent({ ...ev, page: 'https://evil' })
    expect(t.inserted).toHaveLength(0)
  })
})

describe('submitLonavalaLead', () => {
  const lon = { name: 'Meera', phone: '98765 43210', source: 'lonavala', lang: 'en', page: '/retreats/lonavala', website: '' }
  it('saves a name and WhatsApp number as kind "lonavala" (no city, no consent) and emails after the response', async () => {
    const t = await load()
    expect(await t.submitLonavalaLead(lon)).toEqual({ success: true })
    expect(t.inserted).toHaveLength(1)
    expect(t.inserted[0]?.table).toBe('site_leads')
    expect(t.inserted[0]?.row).toMatchObject({ kind: 'lonavala', name: 'Meera', phone: '+919876543210', source: 'lonavala', page: '/retreats/lonavala' })
    await Promise.all(t.afterTasks.map((f) => f()))
    expect(t.emailed).toHaveLength(1)
  })
  it('rejects a bad number or a missing name, saving nothing', async () => {
    const t = await load()
    expect(await t.submitLonavalaLead({ ...lon, phone: '123' })).toEqual({ success: false, field: 'phone' })
    expect(await t.submitLonavalaLead({ ...lon, name: ' ' })).toEqual({ success: false, field: 'name' })
    expect(t.inserted).toHaveLength(0)
  })
  it('a filled honeypot saves nothing, and a database error is reported', async () => {
    const a = await load()
    expect(await a.submitLonavalaLead({ ...lon, website: 'x' })).toEqual({ success: true })
    expect(a.inserted).toHaveLength(0)
    const b = await load({ insertError: true })
    expect(await b.submitLonavalaLead(lon)).toEqual({ success: false, field: 'generic' })
  })
})
