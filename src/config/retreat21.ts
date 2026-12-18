// 21-Day Online Retreat landing page (/21-day-retreat) — every link the page
// uses lives here. Paste the real values over the clearly named placeholders;
// no component needs to change.
//
// A value still written as '[[...]]' is not known yet. A button that would use
// it opens WhatsApp with its own message instead (same rule as src/data/links.ts),
// so no button on the live page ever points at a dead link.

import { WHATSAPP_NUMBER, YOUTUBE_CHANNEL } from '@/data/links'
import { CLASSPLUS_OVERTHINKING_COURSE_LINK } from './overthinkingCoursePaymentLink'

export const RETREAT_WHATSAPP_NUMBER = WHATSAPP_NUMBER // +91 91739 43555
export const RETREAT_YOUTUBE_CHANNEL = YOUTUBE_CHANNEL

/** Razorpay payment link for the ₹9,999 retreat. */
export const RETREAT_PAYMENT_LINK = 'https://rzp.io/rzp/3-weeks'

/** The ₹499 Overthinking Course is sold on Classplus: the ₹499 button opens its checkout. */
export const OVERTHINKING_499_LINK: string = CLASSPLUS_OVERTHINKING_COURSE_LINK

export const RETREAT_PRICE_INR = 9999

/** Text prefilled in WhatsApp when a payment link is still a placeholder. */
export const RETREAT_BOOK_FALLBACK_MESSAGE = {
  en: 'Hi Dr. Kapil, I want to book my seat in the 21-Day Online Retreat (₹9,999).',
  hi: 'नमस्ते Dr. Kapil, मैं 21-Day Online Retreat (₹9,999) में अपनी seat book करना चाहता/चाहती हूँ।',
} as const

/** Refer-a-friend: both get ₹1,000 off. Opens WhatsApp with this prefilled message. */
export const REFER_FRIEND_MESSAGE = {
  en: 'Hi Dr. Kapil, I want to join the 21-Day Online Retreat with a friend. Please send the ₹1,000-off link for both of us.',
  hi: 'नमस्ते Dr. Kapil, मैं अपने दोस्त के साथ 21-Day Online Retreat join करना चाहता/चाहती हूँ। कृपया हम दोनों के लिए ₹1,000 off वाला link भेजिए।',
} as const

export const WHATSAPP_GENERAL_MESSAGE = {
  en: 'Hi Dr. Kapil, I have a question about the 21-Day Online Retreat.',
  hi: 'नमस्ते Dr. Kapil, मुझे 21-Day Online Retreat के बारे में एक सवाल पूछना है।',
} as const

export function whatsappHref(message: string): string {
  return `https://wa.me/${RETREAT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function isPlaceholder(value: string): boolean {
  return value.startsWith('[[') && value.endsWith(']]')
}

/** The ₹9,999 button's target: the payment link, or WhatsApp while the link is a placeholder. */
export function paymentHref(lang: 'en' | 'hi'): string {
  return isPlaceholder(RETREAT_PAYMENT_LINK) ? whatsappHref(RETREAT_BOOK_FALLBACK_MESSAGE[lang]) : RETREAT_PAYMENT_LINK
}

/**
 * YouTube video IDs for the review boxes. Empty string = the box shows the
 * dashed "Review video" placeholder. Filling one in is a one-line change:
 *   telepathy: 'dQw4w9WgXcQ',
 */
export type ReviewVideoKey =
  | 'overthinking'
  | 'chakra'
  | 'aura'
  | 'cosmic'
  | 'telepathy'
  | 'mindReading'
  | 'intuition'
  | 'samadhi'
  | 'kundalini'
  | 'astral'

/** Number printed on each empty box, in page order: tell Claude "video 5 = <YouTube link>". */
export const REVIEW_VIDEO_NUMBER: Record<ReviewVideoKey, number> = {
  overthinking: 1, chakra: 2, aura: 3, cosmic: 4, telepathy: 5, mindReading: 6, intuition: 7, samadhi: 8, kundalini: 9, astral: 10,
}

/** YouTube ID per skill box. Empty ID = box hidden on the live page; add the ID and it shows again. `short` = vertical (9:16) video. */
export const REVIEW_VIDEOS: Record<ReviewVideoKey, { id: string; short: boolean }> = {
  overthinking: { id: 'FqZEOE00sJU', short: true },
  chakra: { id: 'YM0va9vJgOY', short: true },
  aura: { id: 'GghDO-_t0bU', short: true },
  cosmic: { id: 'Go9QZBTDeO8', short: true },
  telepathy: { id: 'Mc795RsxQVU', short: false },
  mindReading: { id: 'cxgi_wFaaio', short: false },
  intuition: { id: 'SI_vVsuWDGk', short: false },
  samadhi: { id: 'uNWLFqACpDU', short: true },
  kundalini: { id: 'EIqr4G3xewY', short: true },
  astral: { id: 'vsWI5fSTtH8', short: false },
}

/** "What participants say" videos, in page order. Titles live in src/content/retreat21.ts (participants.items, same order). */
export const PARTICIPANT_VIDEOS: ReadonlyArray<{ id: string; short: boolean }> = [
  { id: 'aaXbVSt_xsg', short: true },
  { id: 'lqepnUkMQSk', short: false },
  { id: 'l_3qAC_pgPI', short: true },
  { id: 'pRG3sdsXiHM', short: false },
  { id: 'EHSSIf7deLw', short: true },
  { id: 's87Pxs0EP58', short: true },
]

/** Batch facts shared by the page and its Event schema. */
export const RETREAT_BATCH = {
  startDate: '2027-01-01T19:30:00+05:30',
  endDate: '2027-01-21T22:00:00+05:30',
} as const
