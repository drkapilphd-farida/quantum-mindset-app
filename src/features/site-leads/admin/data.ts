// Server only (service role): the seat / offline leads and the event rows for /admin/seat-leads and its CSV export.
import { createServiceClient } from '@/lib/supabase/service'
import { logger } from '@/lib/logger'
import { utmToLine } from '@/lib/analytics/utmLine'
import type { EventRow } from '../funnel'
import { KUNDALI_SOURCE } from '../schema'

export type SiteLeadRecord = {
  id: string
  createdAt: string
  kind: 'seat' | 'offline' | 'lonavala' | 'kundali'
  consent: boolean
  name: string
  phone: string
  city: string | null
  source: string | null
  page: string | null
  batch: string | null
  lang: string
  utm: string | null
}

type LeadRow = {
  id: string
  created_at: string
  kind: string
  consent: boolean
  name: string
  phone: string
  city: string | null
  source: string | null
  page: string | null
  batch: string | null
  lang: string
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  utm_term: string | null
  utm_content: string | null
}

/** Newest first. Never throws: an error shows an empty list (and is logged). */
export async function listSiteLeads(): Promise<SiteLeadRecord[]> {
  const { data, error } = await createServiceClient()
    .from('site_leads')
    .select('id, created_at, kind, consent, name, phone, city, source, page, batch, lang, utm_source, utm_medium, utm_campaign, utm_term, utm_content')
    .order('created_at', { ascending: false })
    .limit(2000)
  if (error) {
    logger.warn('[site-leads] list failed', { code: error.code })
    return []
  }
  return ((data ?? []) as LeadRow[]).map((r) => ({
    id: r.id,
    createdAt: r.created_at,
    kind: r.source === KUNDALI_SOURCE ? 'kundali' : r.kind === 'offline' ? 'offline' : r.kind === 'lonavala' ? 'lonavala' : 'seat',
    consent: r.consent,
    name: r.name,
    phone: r.phone,
    city: r.city,
    source: r.source,
    page: r.page,
    batch: r.batch,
    lang: r.lang,
    utm: utmToLine({ utm_source: r.utm_source ?? '', utm_medium: r.utm_medium ?? '', utm_campaign: r.utm_campaign ?? '', utm_term: r.utm_term ?? '', utm_content: r.utm_content ?? '' }),
  }))
}

/** The last 120 days of events (enough for the 30-day view; "All time" means since counting began, up to this). */
export async function listSiteEvents(): Promise<{ rows: EventRow[]; ok: boolean }> {
  const from = new Date(Date.now() - 120 * 86_400_000).toISOString()
  const rows: EventRow[] = []
  for (let offset = 0; offset < 100_000; offset += 1000) {
    const { data, error } = await createServiceClient()
      .from('site_events')
      .select('session_id, event, page, source, created_at')
      .gte('created_at', from)
      .order('created_at', { ascending: true })
      .range(offset, offset + 999)
    if (error) {
      logger.warn('[site-leads] events list failed', { code: error.code })
      return { rows, ok: false }
    }
    rows.push(...(data as EventRow[]))
    if ((data?.length ?? 0) < 1000) break
  }
  return { rows, ok: true }
}
