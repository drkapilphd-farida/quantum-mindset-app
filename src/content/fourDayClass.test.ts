import { describe, expect, it } from 'vitest'
import { fourDay, fourDayMeta } from './fourDayClass'
import { classEn } from './fourDayClassEn'

// The one place the word "demo" may appear: the heading that says this is NOT a demo.
const everything = JSON.stringify({ fourDay, fourDayMeta, classEn }).replace(fourDay.whole.title, '')

describe('/4-day-class copy rules', () => {
  it('never says free / मुफ़्त / निःशुल्क / demo class', () => {
    for (const word of [/\bfree\b/i, /मुफ़्त|मुफ्त/, /निःशुल्क|नि:शुल्क/, /demo/i]) expect(everything).not.toMatch(word)
  })
  it('says "demo" only in the heading that denies it', () => {
    expect(fourDay.whole.title).toBe('यह demo या preview class नहीं, पूरी workshop है')
    expect(JSON.stringify({ fourDay, fourDayMeta, classEn }).match(/demo/gi)).toHaveLength(1)
  })
  it('names no other program, price or link', () => {
    for (const word of [/21[- ]?day/i, /21 दिन/, /retreat/i, /रिट्रीट/, /workshop(?! )/i, /course/i, /₹\s?\d/, /rzp\.io/, /https?:\/\//]) {
      const hit = everything.match(word)
      // "500+ workshops" is part of Dr. Kapil's own bio line and is allowed.
      if (hit !== null && hit[0].toLowerCase() === 'workshop' && /500\+ workshops/.test(everything)) continue
      expect(hit, String(word)).toBeNull()
    }
  })
})
