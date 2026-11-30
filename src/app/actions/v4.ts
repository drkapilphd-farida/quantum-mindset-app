'use server'

import { z } from 'zod'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'
import { logger } from '@/lib/logger'
import { AttributionSchema, attributionColumns } from '@/features/v4/attribution'
import { FORM_TEMPLATE, forwardLead, sendTemplate } from '@/features/v4/whatsappTemplates'

// BRIEF v4 §8–§9 server actions: the WhatsApp form, and the UTM/ref of a
// payment (sent by /thank-you with Razorpay's payment id).

const LeadSchema = z.object({
  name: z.string().trim().min(1).max(80),
  whatsapp: z
    .string()
    .trim()
    .transform((value) => value.replace(/[\s-]/g, '').replace(/^(?:\+?91|0)?(?=[6-9]\d{9}$)/, '+91'))
    .pipe(z.string().regex(/^\+91[6-9]\d{9}$/)),
  city: z.string().trim().max(60).optional(),
  consent: z.boolean(),
  page: z.string().trim().min(1).max(40),
  lang: z.enum(['en', 'hi']),
  attribution: AttributionSchema,
})

export type V4LeadResult = { ok: true } | { ok: false; error: 'invalid' | 'busy' | 'failed' }

export async function submitV4Lead(input: unknown): Promise<V4LeadResult> {
  const ip = await getClientIp()
  if (!checkRateLimit(`v4-lead:${ip}`, { max: 5, windowMs: 60_000 }).allowed) return { ok: false, error: 'busy' }
  const parsed = LeadSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: 'invalid' }
  const lead = parsed.data

  // Template goes only with consent — and stays a placeholder until approved.
  const templateStatus = lead.consent ? await sendTemplate(FORM_TEMPLATE) : 'no_consent'
  try {
    const { error } = await createServiceClient()
      .from('v4_leads')
      .insert({
        name: lead.name,
        whatsapp: lead.whatsapp,
        city: lead.city ?? null,
        consent: lead.consent,
        page: lead.page,
        lang: lead.lang,
        template_status: templateStatus,
        ...attributionColumns(lead.attribution),
      })
    if (error !== null) {
      logger.warn('[v4-lead] not saved', { error: error.message })
      return { ok: false, error: 'failed' }
    }
  } catch (error) {
    logger.warn('[v4-lead] not saved', { error: error instanceof Error ? error.message : String(error) })
    return { ok: false, error: 'failed' }
  }
  if (lead.consent) await forwardLead({ ...lead, attribution: attributionColumns(lead.attribution) })
  return { ok: true }
}

const PaymentAttributionSchema = z.object({
  paymentId: z.string().regex(/^pay_[A-Za-z0-9]{8,30}$/),
  page: z.string().trim().max(40).optional(),
  attribution: AttributionSchema,
})

/** /thank-you → attach the visitor's UTM/ref to the payment row (the webhook fills product and amount). */
export async function recordV4PaymentAttribution(input: unknown): Promise<void> {
  const ip = await getClientIp()
  if (!checkRateLimit(`v4-pay-attr:${ip}`, { max: 10, windowMs: 60_000 }).allowed) return
  const parsed = PaymentAttributionSchema.safeParse(input)
  if (!parsed.success) return
  const { paymentId, page, attribution } = parsed.data
  try {
    await createServiceClient()
      .from('v4_payments')
      .upsert({ razorpay_payment_id: paymentId, page: page ?? null, updated_at: new Date().toISOString(), ...attributionColumns(attribution) }, { onConflict: 'razorpay_payment_id' })
  } catch (error) {
    logger.warn('[v4-payment] attribution not saved', { error: error instanceof Error ? error.message : String(error) })
  }
}
