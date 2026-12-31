import { Resend } from 'resend'
import { logger } from '@/lib/logger'
import { KUNDALI_CONCERNS, type KundaliLead, type LonavalaLead, type OfflineLead, type SeatLead } from './schema'

// New seat / offline request → an email to Dr. Kapil with a one-tap WhatsApp reply.
// Same Resend setup and "unconfigured = skip, never throw" rule as the school form.
export const SITE_LEAD_NOTIFY_EMAIL = 'drkapilphd@gmail.com'

const wa = (phone: string, text: string): string => `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(text)}`

export function seatLeadEmail(lead: SeatLead): { subject: string; text: string } {
  return {
    subject: `New seat request: ${lead.name}`,
    text: [
      'New "Book your seat" request (4-day workshop, ₹2,499)',
      '',
      `Name: ${lead.name}`,
      `WhatsApp: ${lead.phone}`,
      `Batch shown: ${lead.batch ?? '—'}`,
      `Button: ${lead.source}`,
      `Page language: ${lead.lang === 'hi' ? 'Hindi' : 'English'}`,
      '',
      'Reply on WhatsApp (one tap):',
      wa(lead.phone, `Namaste ${lead.name}, thank you for booking the 4-day live workshop (fee ₹2,499). Shall I help you confirm your seat? — Dr. Kapil Dev Sharma, Mind Ur Mind`),
      '',
      'All requests and counts: /admin/seat-leads',
    ].join('\n'),
  }
}

export function offlineLeadEmail(lead: OfflineLead): { subject: string; text: string } {
  return {
    subject: `New offline interest: ${lead.name} (${lead.city})`,
    text: [
      'New offline workshop / retreat interest (/offline)',
      '',
      `Name: ${lead.name}`,
      `WhatsApp: ${lead.phone}`,
      `City: ${lead.city}`,
      `Page language: ${lead.lang === 'hi' ? 'Hindi' : 'English'}`,
      '',
      'Reply on WhatsApp (one tap):',
      wa(lead.phone, `Namaste ${lead.name}, thank you for your interest in the offline workshop in ${lead.city}. — Dr. Kapil Dev Sharma, Mind Ur Mind`),
      '',
      'All requests: /admin/seat-leads',
    ].join('\n'),
  }
}

export function lonavalaLeadEmail(lead: LonavalaLead): { subject: string; text: string } {
  return {
    subject: `New Lonavala retreat request: ${lead.name}`,
    text: [
      'New Lonavala retreat request (/retreats/lonavala)',
      '',
      `Name: ${lead.name}`,
      `WhatsApp: ${lead.phone}`,
      `Page language: ${lead.lang === 'hi' ? 'Hindi' : 'English'}`,
      '',
      'Reply on WhatsApp (one tap):',
      wa(lead.phone, `Namaste ${lead.name}, thank you for your interest in the Lonavala retreat. — Dr. Kapil Dev Sharma, Mind Ur Mind`),
      '',
      'All requests and counts: /admin/seat-leads',
    ].join('\n'),
  }
}

export function kundaliLeadEmail(lead: KundaliLead): { subject: string; text: string } {
  const hi = lead.lang === 'hi'
  return {
    subject: `New Mind Kundali: ${lead.name} (${KUNDALI_CONCERNS[lead.concern]})`,
    text: [
      'Someone opened their Mind Kundali (/mind-kundali)',
      '',
      `Name: ${lead.name}`,
      `WhatsApp: ${lead.phone}`,
      `What hurts most: ${KUNDALI_CONCERNS[lead.concern]}`,
      `Agreed to WhatsApp messages: ${lead.consent ? 'Yes' : 'No'}`,
      `Page language: ${hi ? 'Hindi' : 'English'}`,
      '',
      ...(lead.consent
        ? ['Message them on WhatsApp (one tap):', wa(lead.phone, hi ? `नमस्ते ${lead.name} जी, आपने अपनी Mind Kundali देखी। उसमें सबसे सही बात क्या लगी? — डॉ. कपिल` : `Namaste ${lead.name}, you saw your Mind Kundali. What felt most right in it? — Dr. Kapil`)]
        : ['They did not agree to messages, so please do not message them first.']),
      '',
      'All requests and counts: /admin/seat-leads',
    ].join('\n'),
  }
}

/** Best-effort: never throws; false when not sent. */
export async function sendSiteLeadNotification(message: { subject: string; text: string }): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    logger.warn('[site-leads] RESEND_API_KEY not set, skipping email notification')
    return false
  }
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev',
      to: process.env.SITE_LEAD_NOTIFY_EMAIL ?? SITE_LEAD_NOTIFY_EMAIL,
      subject: message.subject,
      text: message.text,
    })
    if (error) {
      logger.warn('[site-leads] failed to send notification email', { error: error.message })
      return false
    }
    return true
  } catch (error) {
    logger.warn('[site-leads] notification email threw', { error: error instanceof Error ? error.message : 'unknown' })
    return false
  }
}
