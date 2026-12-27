import { describe, expect, it } from 'vitest'
import { batchLabelEn, batchLabelHi, nextBatch } from './fourDayBatch'

// All instants below are written in IST (+05:30).
const at = (iso: string): Date => new Date(`${iso}+05:30`)
const hi = (iso: string): string => batchLabelHi(nextBatch(at(iso)))

describe('nextBatch (IST)', () => {
  it('the first batch is 7–10 January 2027, whatever the date before it (never December)', () => {
    expect(hi('2026-12-27T21:00:00')).toBe('7–10 जनवरी')
    expect(hi('2026-12-01T09:00:00')).toBe('7–10 जनवरी')
    expect(hi('2027-01-01T00:00:00')).toBe('7–10 जनवरी')
    expect(batchLabelEn(nextBatch(at('2026-12-27T21:00:00')))).toBe('7–10 January')
  })
  it('stays on 7–10 January until 8 PM on its first night, then moves to 24–27 January', () => {
    expect(hi('2027-01-07T19:59:00')).toBe('7–10 जनवरी')
    expect(hi('2027-01-07T20:00:00')).toBe('24–27 जनवरी')
    expect(hi('2027-01-09T12:00:00')).toBe('24–27 जनवरी')
  })
  it('then 7–10 of the next month, switching at 8 PM on the 24th', () => {
    expect(hi('2027-01-24T19:59:00')).toBe('24–27 जनवरी')
    expect(hi('2027-01-24T20:00:00')).toBe('7–10 फ़रवरी')
    expect(hi('2027-02-07T20:00:00')).toBe('24–27 फ़रवरी')
  })
  it('crosses the year end (later Decembers show December, because they are real batches)', () => {
    expect(hi('2027-11-24T20:00:00')).toBe('7–10 दिसंबर')
    expect(hi('2027-12-24T20:00:00')).toBe('7–10 जनवरी')
  })
  it('uses the IST date, not UTC', () => {
    expect(hi('2027-03-07T19:00:00')).toBe('7–10 मार्च')
    expect(hi('2027-03-07T21:00:00')).toBe('24–27 मार्च')
  })
})
