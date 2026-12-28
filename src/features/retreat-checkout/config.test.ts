import { describe, expect, it } from 'vitest'
import { buildPaymentLinkBody } from '@/lib/razorpay/paymentLinksApi'
import { RETREAT_PRICE_INR } from '@/config/retreat21'
import { retreatOptionClosesAtMs } from './config'

describe('retreat checkout', () => {
  it('sends no empty customer object (Razorpay rejects it) and the right amount in paise', () => {
    const body = buildPaymentLinkBody({ amountInr: RETREAT_PRICE_INR.both, description: 'x', notes: { program: 'online_retreat_14' }, expireAtMs: Date.parse('2027-01-11T22:00:00+05:30') }, Date.parse('2026-12-28T00:00:00Z'))
    expect('customer' in body).toBe(false)
    expect(body['amount']).toBe(899900)
  })
  it('a part stops taking payments at the end of its first class day (IST)', () => {
    expect(retreatOptionClosesAtMs('p1')).toBe(Date.parse('2027-01-11T22:00:00+05:30'))
    expect(retreatOptionClosesAtMs('both')).toBe(Date.parse('2027-01-11T22:00:00+05:30'))
    expect(retreatOptionClosesAtMs('p2')).toBe(Date.parse('2027-01-28T22:00:00+05:30'))
  })
})
