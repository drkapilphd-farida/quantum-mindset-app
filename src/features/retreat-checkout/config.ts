import { RETREAT_PARTS, type RetreatOption } from '@/config/retreat21'

/** notes.program on the Razorpay link. Not the Quantum Speed Reading note, so the webhook grants no access. */
export const RETREAT_PROGRAM_NOTE = 'online_retreat_14'

export const OPTION_TEXT: Record<RetreatOption, string> = {
  p1: '14-Day Online Retreat: Part 1, Peace of Mind (11–17 Jan 2027)',
  p2: '14-Day Online Retreat: Part 2, Deeper Experiences (28 Jan–3 Feb 2027)',
  both: '14-Day Online Retreat: both parts (11–17 Jan and 28 Jan–3 Feb 2027), Overthinking Course included',
}

/** When this option stops taking payments: the end of the first class day of the first part it covers. */
export function retreatOptionClosesAtMs(option: RetreatOption): number {
  const first = option === 'p2' ? RETREAT_PARTS.p2 : RETREAT_PARTS.p1
  return Date.parse(first.firstDayEndsAt)
}
