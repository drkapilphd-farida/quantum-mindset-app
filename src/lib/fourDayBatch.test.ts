import { describe, expect, it } from 'vitest'
import { batchLabelHi, nextBatch } from './fourDayBatch'

// All instants below are written in IST (+05:30).
const at = (iso: string): Date => new Date(`${iso}+05:30`)

describe('nextBatch (IST)', () => {
  it('shows 7–10 January on 27 December after the last night', () => {
    expect(batchLabelHi(nextBatch(at('2026-12-27T22:00:00')))).toBe('7–10 जनवरी')
  })
  it('still shows 24–27 December at 9:59 PM on the fourth night', () => {
    expect(batchLabelHi(nextBatch(at('2026-12-27T21:59:00')))).toBe('24–27 दिसंबर')
  })
  it('moves from 7–10 to 24–27 of the same month after the tenth', () => {
    expect(batchLabelHi(nextBatch(at('2027-01-10T22:00:00')))).toBe('24–27 जनवरी')
    expect(batchLabelHi(nextBatch(at('2027-01-11T09:00:00')))).toBe('24–27 जनवरी')
  })
  it('moves to the next month after the 27th and across the year end', () => {
    expect(batchLabelHi(nextBatch(at('2027-01-28T00:30:00')))).toBe('7–10 फ़रवरी')
    expect(batchLabelHi(nextBatch(at('2026-12-28T10:00:00')))).toBe('7–10 जनवरी')
  })
  it('uses the IST date, not UTC (late evening IST on the 10th is still the 10th)', () => {
    expect(batchLabelHi(nextBatch(at('2027-03-10T21:00:00')))).toBe('7–10 मार्च')
  })
})
