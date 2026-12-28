import { describe, expect, it } from 'vitest'
import { dayMonth, earlyBirdLastDay, residentialDates, residentialFee } from './residentialRetreats'

const ist = (iso: string): number => Date.parse(`${iso}+05:30`)

describe('residential retreats', () => {
  it('early bird ends 15 days before arrival: Lonavala 4 Jan, Rishikesh 27 Feb', () => {
    expect(earlyBirdLastDay('lonavala')).toBe('2027-01-04')
    expect(earlyBirdLastDay('rishikesh')).toBe('2027-02-27')
  })

  it('charges ₹27,000 through the last early-bird day (IST) and ₹30,000 from the next minute', () => {
    expect(residentialFee('lonavala', ist('2026-12-28T10:00:00')).amountInr).toBe(27000)
    expect(residentialFee('lonavala', ist('2027-01-04T23:59:59')).amountInr).toBe(27000)
    expect(residentialFee('lonavala', ist('2027-01-05T00:00:00')).amountInr).toBe(30000)
    expect(residentialFee('rishikesh', ist('2027-02-27T23:59:59')).early).toBe(true)
    expect(residentialFee('rishikesh', ist('2027-02-28T00:00:00')).early).toBe(false)
  })

  it('words the dates in English and Hindi', () => {
    expect(dayMonth('2027-01-04', 'en')).toBe('4 January')
    expect(dayMonth('2027-02-27', 'hi')).toBe('27 फ़रवरी')
    expect(residentialDates('lonavala', 'en')).toEqual({ arrive: '19 January', training: '20–23 January', year: '2027' })
    expect(residentialDates('rishikesh', 'hi')).toEqual({ arrive: '14 मार्च', training: '15–18 मार्च', year: '2027' })
  })
})
