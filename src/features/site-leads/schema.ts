import { z } from 'zod'
import { normalizeIndianMobile } from '@/lib/phone/indianMobile'

// The "Book your seat" form (home, nav, sticky bar) and the /offline interest form,
// validated again on the server. Outside the 'use server' file, which may only
// export async functions.

export const SEAT_SOURCES = ['hero', 'nights', 'reviews', 'faq', 'nav', 'sticky', 'class', 'lonavala', 'kundali', 'other'] as const
export type SeatSource = (typeof SEAT_SOURCES)[number]

export const SITE_EVENTS = ['visit', 'cta_click', 'form_open', 'form_submit'] as const
export type SiteEvent = (typeof SITE_EVENTS)[number]

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const

const phoneField = z
  .string()
  .trim()
  .transform((value, ctx) => {
    const mobile = normalizeIndianMobile(value)
    if (mobile === null) {
      ctx.addIssue({ code: 'custom', message: 'phone' })
      return z.NEVER
    }
    return mobile
  })

const common = {
  name: z.string().trim().min(2, 'name').max(100, 'name'),
  phone: phoneField,
  lang: z.enum(['en', 'hi']).default('en'),
  page: z.string().trim().max(80).optional(),
  /** The visitor's utm_* params from the landing URL. */
  utm: z.record(z.string().max(40), z.string().trim().max(200)).optional(),
  /** Honeypot: hidden from people, filled by bots. The action then pretends success and saves nothing. */
  website: z.string().max(500).optional(),
}

export const SeatLeadSchema = z.object({
  ...common,
  source: z.enum(SEAT_SOURCES).default('other'),
  /** Which batch the visitor saw, e.g. "7–10 January". */
  batch: z.string().trim().max(40).optional(),
})
export type SeatLead = z.output<typeof SeatLeadSchema>

/** /retreats/lonavala: name + WhatsApp number only. No payment. */
export const LonavalaLeadSchema = z.object({ ...common })
export type LonavalaLead = z.output<typeof LonavalaLeadSchema>

export const OfflineLeadSchema = z.object({
  ...common,
  city: z.string().trim().min(2, 'city').max(100, 'city'),
  consent: z.literal(true, { message: 'consent' }),
})
export type OfflineLead = z.output<typeof OfflineLeadSchema>

/** What hurts the most, chosen in Mind Kundali. The name is what the admin list shows. */
export const KUNDALI_CONCERNS = { paisa: 'Money', kaam: 'Work', rishta: 'Relationships', neend: 'Thoughts do not stop', raah: 'No clear direction' } as const
type KundaliConcern = keyof typeof KUNDALI_CONCERNS

/** Mind Kundali: name + WhatsApp number, the concern, and whether they agreed to be messaged. Birth details are never sent. */
export const KundaliLeadSchema = z.object({
  ...common,
  concern: z.enum(Object.keys(KUNDALI_CONCERNS) as [KundaliConcern, ...KundaliConcern[]]),
  consent: z.boolean().default(false),
})
export type KundaliLead = z.output<typeof KundaliLeadSchema>

/** Mind Kundali rows are told apart by this source (kind stays 'seat', so the table needs no change). */
export const KUNDALI_SOURCE = 'mind-kundali'

export const SiteEventSchema = z.object({
  sessionId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/),
  event: z.enum(SITE_EVENTS),
  /** The page path the event happened on, e.g. "/" or "/hi/offline". */
  page: z.string().regex(/^\/[A-Za-z0-9\-_/]{0,78}$/),
  source: z.enum(SEAT_SOURCES).optional(),
  lang: z.enum(['en', 'hi']).optional(),
  utm: z.record(z.string().max(40), z.string().trim().max(200)).optional(),
})
export type SiteEventInput = z.output<typeof SiteEventSchema>

export function utmColumns(utm: Record<string, string> | undefined): Record<(typeof UTM_KEYS)[number], string | null> {
  return Object.fromEntries(UTM_KEYS.map((k) => [k, (utm?.[k] ?? '').slice(0, 200) || null])) as Record<(typeof UTM_KEYS)[number], string | null>
}

type LeadRow = { kind: string; name: string; phone: string; city?: string | null; consent: boolean; source: string; page: string | null; batch?: string | null; lang: string } & Record<(typeof UTM_KEYS)[number], string | null>

export function seatLeadRow(lead: SeatLead): LeadRow {
  return {
    kind: 'seat',
    name: lead.name,
    phone: lead.phone,
    consent: false,
    source: lead.source,
    page: lead.page ?? null,
    batch: lead.batch ?? null,
    lang: lead.lang,
    ...utmColumns(lead.utm),
  }
}

export function offlineLeadRow(lead: OfflineLead): LeadRow {
  return {
    kind: 'offline',
    name: lead.name,
    phone: lead.phone,
    city: lead.city,
    consent: true,
    source: 'offline',
    page: lead.page ?? null,
    lang: lead.lang,
    ...utmColumns(lead.utm),
  }
}

export function lonavalaLeadRow(lead: LonavalaLead): LeadRow {
  return {
    kind: 'lonavala',
    name: lead.name,
    phone: lead.phone,
    consent: false,
    source: 'lonavala',
    page: lead.page ?? null,
    lang: lead.lang,
    ...utmColumns(lead.utm),
  }
}

export function kundaliLeadRow(lead: KundaliLead): LeadRow {
  return {
    kind: 'seat',
    name: lead.name,
    phone: lead.phone,
    consent: lead.consent,
    source: KUNDALI_SOURCE,
    page: lead.page ?? null,
    batch: KUNDALI_CONCERNS[lead.concern],
    lang: lead.lang,
    ...utmColumns(lead.utm),
  }
}
