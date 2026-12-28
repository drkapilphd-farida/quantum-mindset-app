'use server'

import { z } from 'zod'
import { logger } from '@/lib/logger'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'
import { createPaymentLink, hasPaymentLinksApi } from '@/lib/razorpay/paymentLinksApi'
import { RETREAT_PRICE_INR } from '@/config/retreat21'
import { OPTION_TEXT, RETREAT_PROGRAM_NOTE, retreatOptionClosesAtMs } from './config'

// 14-Day Online Retreat checkout. Each click makes its own single-use Razorpay link for the
// chosen option (Part 1 ₹4,999, Part 2 ₹4,999, both ₹8,999). The payment comes back through the
// existing Razorpay webhook; because notes.program is not the Quantum Speed Reading note, that webhook
// grants nothing and saves the payment to the unmatched list for the admin. No learner record
// or access is touched here.

const InputSchema = z.object({ option: z.enum(['p1', 'p2', 'both']) })

export type RetreatCheckoutResult = { ok: true; url: string } | { ok: false; reason: 'closed' | 'unavailable' | 'rate_limited' }

export async function startRetreatCheckout(input: unknown): Promise<RetreatCheckoutResult> {
  const parsed = InputSchema.safeParse(input)
  if (!parsed.success) return { ok: false, reason: 'unavailable' }
  const { option } = parsed.data
  if (!checkRateLimit(`retreat-checkout:${await getClientIp()}`, { max: 10, windowMs: 60_000 }).allowed) return { ok: false, reason: 'rate_limited' }

  const closesAt = retreatOptionClosesAtMs(option)
  if (Date.now() >= closesAt) return { ok: false, reason: 'closed' }
  if (!hasPaymentLinksApi()) return { ok: false, reason: 'unavailable' }

  const link = await createPaymentLink(
    {
      amountInr: RETREAT_PRICE_INR[option],
      description: OPTION_TEXT[option],
      notes: {
        program: RETREAT_PROGRAM_NOTE,
        option,
        ...(option === 'both' ? { includes_overthinking_course: 'yes' } : {}),
      },
      expireAtMs: closesAt,
    },
    Date.now(),
  )
  if (!link.ok) {
    logger.error('startRetreatCheckout: payment link not created', { status: link.status, option })
    return { ok: false, reason: 'unavailable' }
  }
  return { ok: true, url: link.url }
}
