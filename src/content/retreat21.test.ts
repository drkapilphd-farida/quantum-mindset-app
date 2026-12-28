import { describe, expect, it } from 'vitest'
import { retreat21 } from './retreat21'
import { REFER_FRIEND_MESSAGE, RETREAT_PRICE_INR } from '@/config/retreat21'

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
  it('Money-back Guarantee: named so, first 2 classes of the part you start with, third class cut-off, not on the other part', () => {
    expect(text).not.toMatch(/Result Guarantee/i)
    for (const lang of ['en', 'hi'] as const) {
      const g = retreat21[lang].guarantee
      expect(g.title).toBe('Money-back Guarantee')
      expect(g.badge).toBe('Money-back Guarantee')
      expect(g.text).toMatch(/2/)
      expect(g.text).toMatch(lang === 'en' ? /part you start with/ : /जिस part से शुरू करें/)
      expect(g.text).toMatch(lang === 'en' ? /before the third class/ : /तीसरी class से पहले/)
      expect(g.sub).toMatch(lang === 'en' ? /not separately to the other part/ : /दूसरे part पर अलग से नहीं/)
    }
  })
  it('refer-a-friend ₹1,000 off is only for both parts (₹8,999)', () => {
    for (const lang of ['en', 'hi'] as const) {
      const f = retreat21[lang].fee
      expect(f.friendText).toMatch(/8,999/)
      expect(f.friendText).toMatch(lang === 'en' ? /not for a single part/ : /एक part पर नहीं/)
      const faq = retreat21[lang].faq.items.find((i) => /refer-a-friend/i.test(i.q))
      expect(faq?.a).toMatch(/8,999/)
    }
    expect(REFER_FRIEND_MESSAGE.en).toMatch(/both parts/)
    expect(REFER_FRIEND_MESSAGE.hi).toMatch(/दोनों part/)
  })
})
