import { describe, expect, it } from 'vitest'
import { fourDay, fourDayMeta } from './fourDayClass'
import { classEn, fourDayEn, fourDayMetaEn } from './fourDayClassEn'

// The one place the word "demo" may appear: the heading that says this is NOT a demo.
const everything = JSON.stringify({ fourDay, fourDayMeta, classEn, fourDayEn, fourDayMetaEn }).replace(fourDay.whole.title, '')

describe('/4-day-class copy rules', () => {
  it('never says free / मुफ़्त / निःशुल्क / demo class', () => {
    for (const word of [/\bfree\b/i, /मुफ़्त|मुफ्त/, /निःशुल्क|नि:शुल्क/, /demo/i]) expect(everything).not.toMatch(word)
  })
  it('says "demo" only in the heading that denies it', () => {
    expect(fourDay.whole.title).toBe('यह demo या preview class नहीं, पूरी workshop है')
    expect(JSON.stringify({ fourDay, fourDayMeta, classEn }).match(/demo/gi)).toHaveLength(1)
  })
  it('names no other program or link, and no price but its own ₹2,499', () => {
    for (const word of [/21[- ]?day/i, /21 दिन/, /retreat/i, /रिट्रीट/, /course/i, /₹\s?(?!2,499)\d/, /rzp\.io/, /https?:\/\//]) {
      expect(everything.match(word), String(word)).toBeNull()
    }
  })
  it('the English page is English all through, with the same fee, videos and help', () => {
    expect(JSON.stringify([fourDayEn, fourDayMetaEn])).not.toMatch(/[\u0900-\u097F]/)
    expect(fourDayEn.fee.price).toBe(fourDay.fee.price)
    expect(fourDayEn.fee.text).toContain('full refund')
    expect(fourDayEn.reviews.first.map((v) => v.id)).toEqual(fourDay.reviews.first.map((v) => v.id))
  })
  it('says the fee, the refund and "speak to Dr. Kapil"; "pay later" is for the WhatsApp bot only', () => {
    expect(fourDay.fee.price).toBe('₹2,499')
    expect(fourDay.fee.text).toContain('पूरा पैसा वापस')
    expect(fourDay.fee.helpCta).toBe('Dr. Kapil से बात कीजिए')
    expect(everything).not.toMatch(/pay as you wish|जितना मन|बाद में (fee|पैसे)|fee बाद में|pay later/i)
  })
})
