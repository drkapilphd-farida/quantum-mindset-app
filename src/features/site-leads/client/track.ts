import { trackGaEvent } from '@/lib/analytics/ga4'
import { trackLead } from '@/lib/analytics/conversions'
import { readUtmParams } from '@/lib/analytics/utm'
import { logSiteEvent } from '../actions'
import type { SeatSource, SiteEvent } from '../schema'

// Counts for /admin/seat-leads: visit → button tap → form opened → form sent. Each goes to our
// own table (no name or number, ever) and, for the tap and the sent form, to GA4 / Meta as well.
// Automated browsers (tests, crawlers that say so) are not counted.

const SESSION_KEY = 'site_session'
let memoryId: string | null = null

function randomId(): string {
  try {
    return crypto.randomUUID().replace(/-/g, '')
  } catch {
    return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`
  }
}

/** One id per browser tab visit (kept across a reload). */
export function siteSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY)
    if (existing !== null && /^[A-Za-z0-9_-]{8,64}$/.test(existing)) return existing
    const id = randomId()
    window.sessionStorage.setItem(SESSION_KEY, id)
    return id
  } catch {
    return (memoryId ??= randomId())
  }
}

/** The page's own path without a trailing slash, e.g. "/", "/hi", "/hi/offline". */
export function currentPagePath(): string {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path === '' ? '/' : path.slice(0, 80)
}

export function trackSite(event: SiteEvent, ctx: { lang: 'en' | 'hi'; source?: SeatSource }): void {
  if (typeof window === 'undefined' || navigator.webdriver) return
  const utm = readUtmParams()
  logSiteEvent({ sessionId: siteSessionId(), event, page: currentPagePath(), source: ctx.source, lang: ctx.lang, utm }).catch(() => undefined)
  if (event === 'cta_click') trackGaEvent('seat_cta_click', { source: ctx.source ?? 'other', lang: ctx.lang, ...utm })
  if (event === 'form_submit') trackLead('4-Night Live Class', 'seat_form')
}

/** Mind Kundali: started → number form opened → number sent. Counted apart from the class form. */
export function trackKundali(event: Exclude<SiteEvent, 'visit'>, lang: 'en' | 'hi'): void {
  if (typeof window === 'undefined' || navigator.webdriver) return
  const utm = readUtmParams()
  logSiteEvent({ sessionId: siteSessionId(), event, page: currentPagePath(), source: 'kundali', lang, utm }).catch(() => undefined)
  trackGaEvent(`mind_kundali_${event}`, { lang, ...utm })
  if (event === 'form_submit') trackLead('Mind Kundali', 'mind_kundali')
}

const VISIT_FLAG = 'site_visit_logged'

/** Once per browser tab per page. */
export function trackVisit(lang: 'en' | 'hi'): void {
  if (typeof window === 'undefined') return
  const flag = `${VISIT_FLAG}:${currentPagePath()}`
  try {
    if (window.sessionStorage.getItem(flag) === '1') return
    window.sessionStorage.setItem(flag, '1')
  } catch {
    // storage blocked: count this view anyway
  }
  trackSite('visit', { lang })
}

export const SEAT_OPEN_EVENT = 'seat:open'

/** Opens the "Book your seat" form (the sheet mounted by SiteNav listens for this). */
export function openSeatSheet(source: SeatSource): void {
  window.dispatchEvent(new CustomEvent<SeatSource>(SEAT_OPEN_EVENT, { detail: source }))
}
