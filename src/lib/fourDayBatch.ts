// The 4-night live class (/4-day-class) runs twice a month: nights 7–10 and
// 24–27, 8–10 PM IST. The page always shows the next batch that has not
// finished yet; once the fourth night is over (10 PM IST on the 10th or 27th)
// it moves to the following batch on its own.

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const END_HOUR_IST = 22

export const HINDI_MONTHS = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'] as const

export const ENGLISH_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const

/** [first night, last night] day of month, in order. */
const WINDOWS: ReadonlyArray<readonly [number, number]> = [
  [7, 10],
  [24, 27],
]

export type FourDayBatch = { year: number; month: number; startDay: number; endDay: number }

/** UTC instant at which the last night of a batch ends (22:00 IST). */
function batchEndMs(year: number, month: number, endDay: number): number {
  return Date.UTC(year, month, endDay, END_HOUR_IST, 0, 0) - IST_OFFSET_MS
}

/** The batch whose last night has not ended yet at `now`. */
export function nextBatch(now: Date): FourDayBatch {
  const ist = new Date(now.getTime() + IST_OFFSET_MS)
  let year = ist.getUTCFullYear()
  let month = ist.getUTCMonth()
  for (let step = 0; step < 3; step += 1) {
    for (const [startDay, endDay] of WINDOWS) {
      if (batchEndMs(year, month, endDay) > now.getTime()) return { year, month, startDay, endDay }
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
