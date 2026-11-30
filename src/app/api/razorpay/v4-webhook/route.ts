import { type NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { verifyRazorpayWebhookSignature } from '@/lib/razorpay/verifyWebhookSignature'
import { hasMetaCapi, sendMetaCapiEvent } from '@/lib/analytics/metaCapi'
import { createServiceClient } from '@/lib/supabase/service'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'
import { logger } from '@/lib/logger'
import { SITE_URL } from '@/lib/seo/siteUrl'
import { v4ProductForPayment } from '@/features/v4/products'

// BRIEF v4 §8 — Razorpay `payment.captured` for the Intuition Lab and the
// 21-day retreat → Meta Conversions API Purchase with the real amount.
// event_id = the Razorpay payment id, the same id /thank-you's browser
// Purchase uses, so Meta counts the sale once.
// Set up in Razorpay: Settings → Webhooks → add
//   https://www.mindurmind.org.in/api/razorpay/v4-webhook  (event: payment.captured)
// with its own secret in RAZORPAY_V4_WEBHOOK_SECRET.

const PayloadSchema = z.object({
  event: z.string(),
  payload: z.object({
    payment: z
      .object({
        entity: z.object({
          id: z.string().min(1).max(64),
          amount: z.number().int().nonnegative(),
          currency: z.string().max(8),
          status: z.string().max(32).optional(),
          description: z.string().max(500).nullable().optional(),
          contact: z.string().max(32).nullable().optional(),
          notes: z.union([z.record(z.string(), z.unknown()), z.array(z.unknown())]).optional(),
          created_at: z.number().optional(),
        }),
      })
      .optional(),
  }),
})

export async function POST(request: NextRequest): Promise<NextResponse> {
  const ip = await getClientIp()
  if (!checkRateLimit(`razorpay-v4-webhook:${ip}`, { max: 60, windowMs: 60_000 }).allowed) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429 })
  }
  const secret = process.env.RAZORPAY_V4_WEBHOOK_SECRET ?? ''
  if (secret === '') {
    logger.error('[razorpay-v4-webhook] RAZORPAY_V4_WEBHOOK_SECRET is not set')
    return NextResponse.json({ error: 'Not configured.' }, { status: 500 })
  }
  const rawBody = await request.text()
  const signature = request.headers.get('x-razorpay-signature')
  if (signature === null || !verifyRazorpayWebhookSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 })
  }

  let json: unknown
  try {
    json = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 })
  }
  const parsed = PayloadSchema.safeParse(json)
  if (!parsed.success) return NextResponse.json({ error: 'Invalid payload.' }, { status: 400 })
  const { event, payload } = parsed.data
  const payment = payload.payment?.entity
  if (event !== 'payment.captured' || payment === undefined) return NextResponse.json({ ok: true, ignored: true })

  const notes = payment.notes === undefined || Array.isArray(payment.notes) ? [] : Object.values(payment.notes).filter((v): v is string => typeof v === 'string')
  const product = v4ProductForPayment(payment.amount, [payment.description ?? '', ...notes])
  if (product === null) return NextResponse.json({ ok: true, ignored: true })

  // Record the payment (UTM/ref arrive from /thank-you into the same row).
  let alreadySent = false
  try {
    const supabase = createServiceClient()
    const { data: existing } = await supabase.from('v4_payments').select('capi_sent_at').eq('razorpay_payment_id', payment.id).maybeSingle()
    alreadySent = existing?.capi_sent_at != null
    await supabase.from('v4_payments').upsert(
      {
        razorpay_payment_id: payment.id,
        product: product.name,
        amount_inr: product.value,
        currency: payment.currency,
        status: payment.status ?? 'captured',
        captured_at: new Date((payment.created_at ?? Date.now() / 1000) * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'razorpay_payment_id' },
    )
  } catch (error) {
    // The table may not exist yet (migration not applied): still send the Purchase.
    logger.warn('[razorpay-v4-webhook] payment not recorded', { error: error instanceof Error ? error.message : String(error) })
  }

  // Razorpay retries webhooks: send the Purchase once per payment.
  if (!alreadySent && hasMetaCapi()) {
    const phone = payment.contact !== null && payment.contact !== undefined && /^\+?\d{10,15}$/.test(payment.contact) ? payment.contact : undefined
    await sendMetaCapiEvent({
      eventName: 'Purchase',
      eventId: payment.id,
      eventSourceUrl: `${SITE_URL}/thank-you`,
      customData: { value: product.value, currency: payment.currency, content_name: product.name },
      ...(phone !== undefined ? { phone } : {}),
    })
    try {
      await createServiceClient().from('v4_payments').update({ capi_sent_at: new Date().toISOString() }).eq('razorpay_payment_id', payment.id)
    } catch {
      // not recorded — at worst a retry sends the same event_id again, which Meta de-duplicates
    }
  }
  return NextResponse.json({ ok: true })
}
