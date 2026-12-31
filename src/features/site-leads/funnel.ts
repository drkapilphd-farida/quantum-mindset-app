// The counts behind /admin/seat-leads. Pure: rows in, numbers out.
// "People" = distinct browser sessions (one per tab visit), so a visitor who taps twice counts once.

export type EventRow = { session_id: string; event: string; page: string; source: string | null; created_at: string }

export type FunnelCounts = { visitors: number; tapped: number; opened: number; submitted: number }

export const PERIODS = ['today', 'last7', 'last30', 'all'] as const
export type Period = (typeof PERIODS)[number]
export const PERIOD_LABELS: Record<Period, string> = { today: 'Today', last7: 'Last 7 days', last30: 'Last 30 days', all: 'All time' }

const DAY_MS = 86_400_000
const IST_MS = 19_800_000

/** Start of the IST calendar day containing `now`, as a UTC instant. */
export function istDayStart(now: Date): number {
  return Math.floor((now.getTime() + IST_MS) / DAY_MS) * DAY_MS - IST_MS
}

function since(period: Period, now: Date): number {
  const today = istDayStart(now)
  return period === 'today' ? today : period === 'last7' ? today - 6 * DAY_MS : period === 'last30' ? today - 29 * DAY_MS : 0
}

const HOME = ['/', '/hi']
const OFFLINE = ['/offline', '/hi/offline']
const CLASS = ['/4-day-class', '/4-day-class/en']
const LONAVALA = ['/retreats/lonavala', '/hi/retreats/lonavala']
const KUNDALI = ['/mind-kundali', '/hi/mind-kundali']
export const GROUPS = { home: HOME, class: CLASS, offline: OFFLINE, lonavala: LONAVALA, kundali: KUNDALI } as const
export type Group = keyof typeof GROUPS

function distinct(rows: EventRow[], event: string): number {
  return new Set(rows.filter((r) => r.event === event).map((r) => r.session_id)).size
}

export function funnelFor(rows: EventRow[], group: Group, period: Period, now: Date): FunnelCounts {
  const from = since(period, now)
  const inScope = rows.filter((r) => GROUPS[group].includes(r.page) && Date.parse(r.created_at) >= from)
  return { visitors: distinct(inScope, 'visit'), tapped: distinct(inScope, 'cta_click'), opened: distinct(inScope, 'form_open'), submitted: distinct(inScope, 'form_submit') }
}

/** Which "Book your seat" button people tapped (home and /4-day-class, distinct people per button). */
export function tapsBySource(rows: EventRow[], period: Period, now: Date): Array<{ source: string; people: number }> {
  const from = since(period, now)
  const taps = rows.filter((r) => r.event === 'cta_click' && [...HOME, ...CLASS].includes(r.page) && Date.parse(r.created_at) >= from)
  const by = new Map<string, Set<string>>()
  for (const r of taps) {
    const key = r.source ?? 'other'
    by.set(key, (by.get(key) ?? new Set()).add(r.session_id))
  }
  return [...by.entries()].map(([source, set]) => ({ source, people: set.size })).sort((a, b) => b.people - a.people)
}

export function percent(part: number, whole: number): string {
  return whole === 0 ? '—' : `${Math.round((part / whole) * 100)}%`
}
