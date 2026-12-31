import { describe, expect, it } from 'vitest'
import { homeSeat } from './homeSeat'

const text = JSON.stringify(homeSeat)

describe('home page copy', () => {
  it('has the owner\'s headline in both languages', () => {
    expect(homeSeat.hero.h1.en).toBe('From Overthinking to Calm: a 4-Day Live Workshop')
    expect(homeSeat.hero.h1.hi).toBe('Overthinking से शांति तक: 4 दिन की Live Workshop')
  })
  it('never says free', () => {
    expect(text).not.toMatch(/\bfree\b|मुफ़्त|निःशुल्क/i)
  })
  it('shows no price but this workshop\'s 2,499 and Quantum Speed Reading\'s 9,999', () => {
    const prices = text.match(/₹\s?[\d,]+/g) ?? []
    expect(new Set(prices)).toEqual(new Set(['₹2,499', '₹9,999']))
  })
  it('does not mention the other priced programs or Sharp Brain', () => {
    expect(text).not.toMatch(/Overthinking Course|Telepathy|Cosmic|Sharp Brain|Vadodara/i)
  })
})
