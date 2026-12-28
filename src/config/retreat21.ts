// 14-Day Online Retreat landing page (/14-day-retreat) — every link the page
// uses lives here.

import { WHATSAPP_NUMBER, YOUTUBE_CHANNEL } from '@/data/links'
import { CLASSPLUS_OVERTHINKING_COURSE_LINK } from './overthinkingCoursePaymentLink'

export const RETREAT_WHATSAPP_NUMBER = WHATSAPP_NUMBER // +91 91739 43555
export const RETREAT_YOUTUBE_CHANNEL = YOUTUBE_CHANNEL

/** The ₹499 Overthinking Course is sold on Classplus: the ₹499 button opens its checkout. */
export const OVERTHINKING_499_LINK: string = CLASSPLUS_OVERTHINKING_COURSE_LINK

export type RetreatOption = 'p1' | 'p2' | 'both'

/** One part ₹4,999, both parts ₹8,999. The payment link is made by the server at click (src/features/retreat-checkout). */
export const RETREAT_PRICE_INR: Record<RetreatOption, number> = { p1: 4999, p2: 4999, both: 8999 }
export const RETREAT_PRICE_LOW_INR = 4999

/** Retreat parts. Times are IST. A part stops taking payments when its first class day ends. */
export const RETREAT_PARTS = {
  p1: { startDate: '2027-01-11T19:30:00+05:30', endDate: '2027-01-17T22:00:00+05:30', firstDayEndsAt: '2027-01-11T22:00:00+05:30' },
  p2: { startDate: '2027-01-28T19:30:00+05:30', endDate: '2027-02-03T22:00:00+05:30', firstDayEndsAt: '2027-01-28T22:00:00+05:30' },
} as const

/** Text prefilled in WhatsApp when the payment page could not be opened. */
export const RETREAT_BOOK_FALLBACK_MESSAGE: Record<RetreatOption, { en: string; hi: string }> = {
  p1: {
    en: 'Hi Dr. Kapil, I want to book Part 1 (Peace of Mind, 11–17 Jan) of the 14-Day Online Retreat (₹4,999).',
    hi: 'नमस्ते Dr. Kapil, मैं 14-Day Online Retreat का Part 1 (मन की शांति, 11–17 जनवरी, ₹4,999) book करना चाहता/चाहती हूँ।',
  },
  p2: {
    en: 'Hi Dr. Kapil, I want to book Part 2 (Deeper Experiences, 28 Jan–3 Feb) of the 14-Day Online Retreat (₹4,999).',
    hi: 'नमस्ते Dr. Kapil, मैं 14-Day Online Retreat का Part 2 (गहरे अनुभव, 28 जनवरी–3 फ़रवरी, ₹4,999) book करना चाहता/चाहती हूँ।',
  },
  both: {
    en: 'Hi Dr. Kapil, I want to book both parts of the 14-Day Online Retreat (₹8,999).',
    hi: 'नमस्ते Dr. Kapil, मैं 14-Day Online Retreat के दोनों part (₹8,999) book करना चाहता/चाहती हूँ।',
  },
}

/** Refer-a-friend: both parts (₹8,999) only, both friends get ₹1,000 off. Opens WhatsApp with this prefilled message. */
export const REFER_FRIEND_MESSAGE = {
  en: 'Hi Dr. Kapil, I want to take both parts of the 14-Day Online Retreat (₹8,999) with a friend. Please send the ₹1,000-off link for both of us.',
  hi: 'नमस्ते Dr. Kapil, मैं अपने दोस्त के साथ 14-Day Online Retreat के दोनों part (₹8,999) लेना चाहता/चाहती हूँ। कृपया हम दोनों के लिए ₹1,000 off वाला link भेजिए।',
} as const

export const WHATSAPP_GENERAL_MESSAGE = {
  en: 'Hi Dr. Kapil, I have a question about the 14-Day Online Retreat.',
  hi: 'नमस्ते Dr. Kapil, मुझे 14-Day Online Retreat के बारे में एक सवाल पूछना है।',
} as const

export function whatsappHref(message: string): string {
  return `https://wa.me/${RETREAT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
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
