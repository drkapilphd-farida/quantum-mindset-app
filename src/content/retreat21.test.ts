import { describe, expect, it } from 'vitest'
import { retreat21 } from './retreat21'
import { RETREAT_PRICE_INR } from '@/config/retreat21'

const text = JSON.stringify(retreat21)

describe('14-Day Online Retreat copy', () => {
  it('has the new name, the two parts with their dates, the daily time and the prices', () => {
    for (const lang of ['en', 'hi'] as const) {
      const t = JSON.stringify(retreat21[lang])
      expect(t).toContain('14-Day Online Retreat')
      expect(t).toMatch(/7:30/)
      expect(t).toMatch(/11–17/)
      expect(t).toMatch(/28/)
      expect(retreat21[lang].fee.options.map((o) => o.amount)).toEqual(['₹4,999', '₹4,999', '₹8,999'])
    }
    expect(RETREAT_PRICE_INR).toEqual({ p1: 4999, p2: 4999, both: 8999 })
  })
  it('keeps nothing of the 21-day retreat: name, ₹9,999, early-bird dates', () => {
    expect(text).not.toMatch(/21-Day|21 दिन|21 days|9,999|1 January|1 जनवरी|1–29|early.?bird/i)
  })
  it('never says free', () => {
    expect(text).not.toMatch(/\bfree\b|मुफ़्त|निःशुल्क/i)
  })
  it('gives the Overthinking Course only with both parts', () => {
    expect(retreat21.en.fee.options.find((o) => o.id === 'both')?.note).toContain('Overthinking Course')
    expect(retreat21.en.fee.options.find((o) => o.id === 'p1')?.note).not.toContain('Overthinking')
  })
})
