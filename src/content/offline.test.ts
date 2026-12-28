import { describe, expect, it } from 'vitest'
import { CITIES, EARLY_BIRD_DAYS_BEFORE, WORKSHOP_EARLY_BIRD_INR, WORKSHOP_FEE_INR, offline } from './offline'

const text = JSON.stringify(offline)

describe('/offline copy', () => {
  it('early bird is exactly 10% off the workshop fee, 15 days before', () => {
    expect(WORKSHOP_FEE_INR).toBe(8999)
    expect(Math.round(WORKSHOP_FEE_INR * 0.9)).toBe(WORKSHOP_EARLY_BIRD_INR)
    expect(WORKSHOP_EARLY_BIRD_INR).toBe(8099)
    expect(EARLY_BIRD_DAYS_BEFORE).toBe(15)
  })
  it('lists the six cities and never Vadodara', () => {
    expect([...CITIES]).toEqual(['Mumbai', 'Ahmedabad', 'Delhi NCR', 'Pune', 'Bangalore', 'Hyderabad'])
    expect(text).not.toMatch(/Vadodara|वडोदरा/i)
  })
  it('both retreats carry the owner\'s dates, and Lonavala links to its own page', () => {
    const lonavala = offline.retreats.items.find((i) => i.id === 'lonavala')
    const rishikesh = offline.retreats.items.find((i) => i.id === 'rishikesh')
    expect(lonavala?.dates.en).toContain('19 January')
    expect(lonavala?.dates.en).toContain('20–23 January')
    expect(rishikesh?.dates.en).toContain('14 March')
    expect(rishikesh?.dates.en).toContain('15–18 March')
    expect(lonavala?.href).toBe('/retreats/lonavala')
    expect(lonavala?.hiHref).toBe('/hi/retreats/lonavala')
  })
  it('written prices are only the workshop ones (8,999 and 8,099); retreat fees come from the clock helper', () => {
    const prices = text.match(/₹\s?[\d,]+/g) ?? []
    expect(new Set(prices)).toEqual(new Set(['₹8,999', '₹8,099']))
    expect(text).not.toMatch(/31,000|35,000|45,000|24,999|(?<!\d)5 days|(?<!\d)5 दिन/)
  })
  it('never says free, and takes no payment', () => {
    expect(text).not.toMatch(/\bfree\b|मुफ़्त|निःशुल्क/i)
    expect(offline.form.sub.en).toContain('No payment')
  })
})
