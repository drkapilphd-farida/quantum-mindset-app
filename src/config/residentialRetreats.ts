// Residential retreats (Dec 2026): the one place the dates and the fee are written.
// 4 days · ₹30,000 · stay, sattvic food and training included. Early bird ₹27,000 until 15 days
// before arrival (that whole day, IST), then ₹30,000 automatically. Venue names: none on the site (owner).

export type ResidentialId = 'lonavala' | 'rishikesh'

export const RESIDENTIAL_FEE_INR = 30000
export const RESIDENTIAL_EARLY_FEE_INR = 27000
export const EARLY_BIRD_DAYS_BEFORE = 15

type Retreat = {
  id: ResidentialId
  /** YYYY-MM-DD, the day people arrive. */
  arrive: string
  trainFrom: string
  trainTo: string
}

export const RESIDENTIAL: Record<ResidentialId, Retreat> = {
  lonavala: { id: 'lonavala', arrive: '2027-01-19', trainFrom: '2027-01-20', trainTo: '2027-01-23' },
  rishikesh: { id: 'rishikesh', arrive: '2027-03-14', trainFrom: '2027-03-15', trainTo: '2027-03-18' },
}

const DAY_MS = 86_400_000

/** The last early-bird day, as YYYY-MM-DD (arrival minus 15 days). */
export function earlyBirdLastDay(id: ResidentialId): string {
  const [y, m, d] = RESIDENTIAL[id].arrive.split('-').map(Number) as [number, number, number]
  return new Date(Date.UTC(y, m - 1, d) - EARLY_BIRD_DAYS_BEFORE * DAY_MS).toISOString().slice(0, 10)
}

export type ResidentialFee = { amountInr: number; early: boolean; earlyLastDay: string }

/** The fee right now: ₹27,000 through 23:59:59 IST on the last early-bird day, ₹30,000 after. */
export function residentialFee(id: ResidentialId, nowMs: number): ResidentialFee {
  const earlyLastDay = earlyBirdLastDay(id)
  const early = nowMs <= Date.parse(`${earlyLastDay}T23:59:59+05:30`)
  return { amountInr: early ? RESIDENTIAL_EARLY_FEE_INR : RESIDENTIAL_FEE_INR, early, earlyLastDay }
}

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const HI_MONTHS = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्तूबर', 'नवंबर', 'दिसंबर']

/** "4 January" / "4 जनवरी" from YYYY-MM-DD. */
export function dayMonth(iso: string, lang: 'en' | 'hi'): string {
  const [, m, d] = iso.split('-').map(Number) as [number, number, number]
  return `${d} ${(lang === 'hi' ? HI_MONTHS : EN_MONTHS)[m - 1]}`
}

export const inrText = (n: number): string => `₹${n.toLocaleString('en-IN')}`

/** "19 January arrival · training 20–23 January 2027". */
export function residentialDates(id: ResidentialId, lang: 'en' | 'hi'): { arrive: string; training: string; year: string } {
  const r = RESIDENTIAL[id]
  const month = (iso: string): string => dayMonth(iso, lang).split(' ').slice(1).join(' ')
  const day = (iso: string): number => Number(iso.slice(8))
  return {
    arrive: dayMonth(r.arrive, lang),
    training: `${day(r.trainFrom)}–${day(r.trainTo)} ${month(r.trainTo)}`,
    year: r.arrive.slice(0, 4),
  }
}
