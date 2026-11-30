import { logger } from '@/lib/logger'

// WhatsApp Cloud API templates (BRIEF v4 §9). PLACEHOLDERS ONLY: no template
// text is live until Dr. Sharma approves it. `approved` stays false until
// then, and sendTemplate() never calls WhatsApp while it is false — it only
// records that the template would have gone.
export const WHATSAPP_TEMPLATES = {
  booking_confirm: { approved: false },
  day_before: { approved: false },
  batch_list: { approved: false },
  refund_done: { approved: false },
  graduate_offer: { approved: false }, // 48h, ₹2,499, Week 1 — tokened Razorpay link
  retreat_prep: { approved: false },
  offline_dates: { approved: false },
  residential_booking: { approved: false }, // Lonavala / Rishikesh, ₹5,000
} as const satisfies Record<string, { approved: boolean }>

export type WhatsAppTemplate = keyof typeof WHATSAPP_TEMPLATES

/** The template a site form submission triggers. TODO(owner): confirm which one. */
export const FORM_TEMPLATE: WhatsAppTemplate = 'batch_list'

/** Returns "placeholder" while the template is not approved (always, for now). */
export async function sendTemplate(template: WhatsAppTemplate): Promise<'placeholder' | 'sent' | 'failed'> {
  if (!WHATSAPP_TEMPLATES[template].approved) {
    logger.info('[whatsapp] template not live yet — not sent', { template })
    return 'placeholder'
  }
  // Wire the Cloud API call here once a template is approved
  // (POST https://graph.facebook.com/<ver>/<PHONE_NUMBER_ID>/messages).
  return 'failed'
}

/**
 * Hands a new lead to the WhatsApp bot (outside this repo) when
 * WHATSAPP_LEAD_WEBHOOK_URL is set. Never throws.
 */
export async function forwardLead(lead: Record<string, unknown>): Promise<boolean> {
  const url = process.env.WHATSAPP_LEAD_WEBHOOK_URL ?? ''
  if (url === '') return false
  try {
    const secret = process.env.WHATSAPP_LEAD_WEBHOOK_SECRET ?? ''
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(secret !== '' ? { Authorization: `Bearer ${secret}` } : {}) },
      body: JSON.stringify(lead),
      cache: 'no-store',
      signal: AbortSignal.timeout(5_000),
    })
    return response.ok
  } catch {
    logger.warn('[whatsapp] lead webhook not reached')
    return false
  }
}
