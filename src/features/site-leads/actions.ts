'use server'

import { after } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { logger } from '@/lib/logger'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'
import { KundaliLeadSchema, LonavalaLeadSchema, OfflineLeadSchema, SeatLeadSchema, SiteEventSchema, kundaliLeadRow, lonavalaLeadRow, offlineLeadRow, seatLeadRow, utmColumns } from './schema'
import { kundaliLeadEmail, lonavalaLeadEmail, offlineLeadEmail, seatLeadEmail, sendSiteLeadNotification } from './email'

export type SubmitLeadResult = { success: true } | { success: false; field: 'name' | 'phone' | 'city' | 'consent' | 'generic' }

type Issue = { path: PropertyKey[]; message: string }

function firstField(issues: Issue[]): 'name' | 'phone' | 'city' | 'consent' | 'generic' {
  const key = issues[0]?.path[0]
  return key === 'name' || key === 'phone' || key === 'city' || key === 'consent' ? key : 'generic'
}

// "Book your seat": a name and a WhatsApp number. Saved with the visitor's own (anon)
// client, so the table's RLS applies: insert only, as a new lead, no read-back.
// The email to Dr. Kapil is sent after the response (best-effort).
export async function submitSeatLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = SeatLeadSchema.safeParse(input)
  if (!parsed.success) return { success: false, field: firstField(parsed.error.issues) }
  const lead = parsed.data
  if (lead.website !== undefined && lead.website !== '') return { success: true }
  // A person books once; 6 requests per 10 minutes per IP is plenty (shared Wi-Fi included).
  if (!checkRateLimit(`seat-lead:${await getClientIp()}`, { max: 6, windowMs: 600_000 }).allowed) return { success: false, field: 'generic' }

  const { error } = await (await createClient()).from('site_leads').insert(seatLeadRow(lead))
  if (error) {
    logger.warn('[site-leads] failed to save seat lead', { code: error.code })
    return { success: false, field: 'generic' }
  }
  after(async () => {
    await sendSiteLeadNotification(seatLeadEmail(lead))
  })
  return { success: true }
}

// /offline: name, WhatsApp number, city and the visitor's consent to be contacted. No payment.
export async function submitOfflineLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = OfflineLeadSchema.safeParse(input)
  if (!parsed.success) return { success: false, field: firstField(parsed.error.issues) }
  const lead = parsed.data
  if (lead.website !== undefined && lead.website !== '') return { success: true }
  if (!checkRateLimit(`offline-lead:${await getClientIp()}`, { max: 6, windowMs: 600_000 }).allowed) return { success: false, field: 'generic' }

  const { error } = await (await createClient()).from('site_leads').insert(offlineLeadRow(lead))
  if (error) {
    logger.warn('[site-leads] failed to save offline lead', { code: error.code })
    return { success: false, field: 'generic' }
  }
  after(async () => {
    await sendSiteLeadNotification(offlineLeadEmail(lead))
  })
  return { success: true }
}

// /retreats/lonavala: a name and a WhatsApp number. No payment. Saved as kind "lonavala" so the admin shows them apart.
export async function submitLonavalaLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = LonavalaLeadSchema.safeParse(input)
  if (!parsed.success) return { success: false, field: firstField(parsed.error.issues) }
  const lead = parsed.data
  if (lead.website !== undefined && lead.website !== '') return { success: true }
  if (!checkRateLimit(`lonavala-lead:${await getClientIp()}`, { max: 6, windowMs: 600_000 }).allowed) return { success: false, field: 'generic' }

  const { error } = await (await createClient()).from('site_leads').insert(lonavalaLeadRow(lead))
  if (error) {
    logger.warn('[site-leads] failed to save lonavala lead', { code: error.code })
    return { success: false, field: 'generic' }
  }
  after(async () => {
    await sendSiteLeadNotification(lonavalaLeadEmail(lead))
  })
  return { success: true }
}

// /mind-kundali: name, WhatsApp number, the chosen concern and the (optional) consent to be messaged. No birth details.
export async function submitKundaliLead(input: unknown): Promise<SubmitLeadResult> {
  const parsed = KundaliLeadSchema.safeParse(input)
  if (!parsed.success) return { success: false, field: firstField(parsed.error.issues) }
  const lead = parsed.data
  if (lead.website !== undefined && lead.website !== '') return { success: true }
  if (!checkRateLimit(`kundali-lead:${await getClientIp()}`, { max: 10, windowMs: 600_000 }).allowed) return { success: false, field: 'generic' }

  const { error } = await (await createClient()).from('site_leads').insert(kundaliLeadRow(lead))
  if (error) {
    logger.warn('[site-leads] failed to save kundali lead', { code: error.code })
    return { success: false, field: 'generic' }
  }
  after(async () => {
    await sendSiteLeadNotification(kundaliLeadEmail(lead))
  })
  return { success: true }
}

/** Fire-and-forget from the browser. Never throws, never stores a name or number. */
export async function logSiteEvent(input: unknown): Promise<void> {
  const parsed = SiteEventSchema.safeParse(input)
  if (!parsed.success) return
  try {
    if (!checkRateLimit(`site-event:${await getClientIp()}`, { max: 120, windowMs: 60_000 }).allowed) return
    const { sessionId, event, page, source, lang, utm } = parsed.data
    const u = utmColumns(utm)
    const { error } = await createServiceClient()
      .from('site_events')
      .insert({
        session_id: sessionId,
        event,
        page,
        source: source ?? null,
        lang: lang ?? null,
        utm_source: u.utm_source?.slice(0, 120) ?? null,
        utm_medium: u.utm_medium?.slice(0, 120) ?? null,
        utm_campaign: u.utm_campaign,
      })
    if (error) logger.warn('[site-leads] event not saved', { code: error.code, event })
  } catch {
    // counting must never break the page
  }
}
