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
  it('Lonavala has no invented date or fee', () => {
    const lonavala = offline.retreats.items.find((i) => i.id === 'lonavala')
    expect(lonavala?.dates.en).toBe('Dates soon')
    expect(lonavala?.dates.hi).toBe('तारीख़ जल्द')
    expect(lonavala?.fee).toBeNull()
  })
  it('shows only the site\'s own prices: 31,000 (Rishikesh), 8,999 and 8,099', () => {
    const prices = text.match(/₹\s?[\d,]+/g) ?? []
    expect(new Set(prices)).toEqual(new Set(['₹31,000', '₹8,999', '₹8,099']))
  })
  it('never says free, and takes no payment', () => {
    expect(text).not.toMatch(/\bfree\b|मुफ़्त|निःशुल्क/i)
    expect(offline.form.sub.en).toContain('No payment')
  })
})
