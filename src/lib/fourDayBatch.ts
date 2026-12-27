// The 4-night live class (/4-day-class) runs twice a month: nights 7–10 and
// 24–27, 8–10 PM IST. The first batch is 7–10 January 2027, so nothing before
// that date is ever shown. The page shows the next batch whose FIRST night has
// not started yet: from 8 PM IST on the first night of a batch it moves on to
// the following one.

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const START_HOUR_IST = 20

export const HINDI_MONTHS = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'] as const
export const ENGLISH_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const

/** [first night, last night] day of month, in order. */
const WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [7, 10],
  [24, 27],
]

/** The first batch ever: 7–10 January 2027. */
const FIRST = { year: 2027, month: 0 } as const

export type FourDayBatch = { year: number; month: number; startDay: number; endDay: number }

/** UTC instant at which the first night of a batch begins (8 PM IST). */
function batchStartMs(year: number, month: number, startDay: number): number {
  return Date.UTC(year, month, startDay, START_HOUR_IST, 0, 0) - IST_OFFSET_MS
}

/** The first batch (from 7–10 January 2027 on) whose first night has not begun yet at `now`. */
export function nextBatch(now: Date): FourDayBatch {
  const ist = new Date(now.getTime() + IST_OFFSET_MS)
  let year = Math.max(ist.getUTCFullYear(), FIRST.year)
  let month = year === FIRST.year && ist.getUTCFullYear() < FIRST.year ? FIRST.month : ist.getUTCFullYear() > FIRST.year ? ist.getUTCMonth() : Math.max(ist.getUTCMonth(), FIRST.month)
  for (let step = 0; step < 4; step += 1) {
    for (const [startDay, endDay] of WINDOWS) {
      if (batchStartMs(year, month, startDay) > now.getTime()) return { year, month, startDay, endDay }
    }
    month += 1
    if (month > 11) {
      month = 0
      year += 1
    }
  }
  throw new Error('nextBatch: no batch found')
}

/** "7–10 जनवरी" */
export function batchLabelHi(b: FourDayBatch): string {
  return `${b.startDay}–${b.endDay} ${HINDI_MONTHS[b.month]}`
}

/** "7–10 January" */
export function batchLabelEn(b: FourDayBatch): string {
  return `${b.startDay}–${b.endDay} ${ENGLISH_MONTHS[b.month]}`
}
