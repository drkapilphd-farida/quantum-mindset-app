import { describe, expect, it } from 'vitest'
import { funnelFor, istDayStart, percent, tapsBySource, type EventRow } from './funnel'

const now = new Date('2027-01-05T10:00:00Z') // 15:30 IST on 5 Jan
const row = (session_id: string, event: string, created_at: string, page = '/', source: string | null = null): EventRow => ({ session_id, event, page, source, created_at })

describe('seat funnel', () => {
  const rows = [
    row('aaaaaaaa', 'visit', '2027-01-05T05:00:00Z'),
    row('aaaaaaaa', 'cta_click', '2027-01-05T05:01:00Z', '/', 'hero'),
    row('aaaaaaaa', 'cta_click', '2027-01-05T05:02:00Z', '/', 'hero'), // a second tap: still one person
    row('aaaaaaaa', 'form_open', '2027-01-05T05:02:00Z'),
    row('aaaaaaaa', 'form_submit', '2027-01-05T05:03:00Z'),
    row('bbbbbbbb', 'visit', '2027-01-05T06:00:00Z', '/hi'),
    row('bbbbbbbb', 'cta_click', '2027-01-05T06:01:00Z', '/hi', 'sticky'),
    row('cccccccc', 'visit', '2027-01-01T06:00:00Z'), // 4 days ago
    row('dddddddd', 'visit', '2027-01-05T07:00:00Z', '/offline'),
  ]
  it('counts distinct people per step, English and Hindi home together', () => {
    expect(funnelFor(rows, 'home', 'today', now)).toEqual({ visitors: 2, tapped: 2, opened: 1, submitted: 1 })
  })
  it('windows: today vs last 7 days', () => {
    expect(funnelFor(rows, 'home', 'last7', now).visitors).toBe(3)
    expect(funnelFor(rows, 'home', 'today', now).visitors).toBe(2)
  })
  it('keeps /offline apart from home', () => {
    expect(funnelFor(rows, 'offline', 'all', now).visitors).toBe(1)
    expect(funnelFor(rows, 'home', 'all', now).visitors).toBe(3)
  })
  it('counts taps per button by person', () => {
    expect(tapsBySource(rows, 'all', now)).toEqual([{ source: 'hero', people: 1 }, { source: 'sticky', people: 1 }])
  })
  it('IST day starts at 18:30 UTC the evening before', () => {
    expect(new Date(istDayStart(now)).toISOString()).toBe('2027-01-04T18:30:00.000Z')
  })
  it('percent handles zero', () => {
    expect(percent(1, 0)).toBe('—')
    expect(percent(1, 4)).toBe('25%')
  })
})
