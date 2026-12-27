import { describe, expect, it } from 'vitest'
import { fourDay, fourDayMeta } from './fourDayClass'

const everything = JSON.stringify({ fourDay, fourDayMeta })

describe('/4-day-class copy rules', () => {
  it('never says free / मुफ़्त / निःशुल्क / demo class', () => {
    for (const word of [/\bfree\b/i, /मुफ़्त|मुफ्त/, /निःशुल्क|नि:शुल्क/, /demo class/i]) expect(everything).not.toMatch(word)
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
