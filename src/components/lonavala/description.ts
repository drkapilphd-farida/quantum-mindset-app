import { dayMonth, inrText, residentialFee, residentialDates } from '@/config/residentialRetreats'

/** The meta description, with today's fee (early bird until 4 January, then ₹30,000). */
export function lonavalaDescription(lang: 'en' | 'hi', nowMs: number): string {
  const fee = residentialFee('lonavala', nowMs)
  const d = residentialDates('lonavala', lang)
  const until = dayMonth(fee.earlyLastDay, lang)
  if (lang === 'hi') {
    return `लोनावला में 4 दिन का residential meditation retreat, Dr. Kapil Dev Sharma के साथ। ${d.arrive} को पहुँचना, training ${d.training} ${d.year}। रहना, सात्विक भोजन और training शामिल। ${inrText(fee.amountInr)}${fee.early ? ` (Early bird, ${until} तक)` : ''}।`
  }
  return `A 4-day residential meditation retreat in Lonavala with Dr. Kapil Dev Sharma. Arrive ${d.arrive}, training ${d.training} ${d.year}. Stay, sattvic food and training included. ${inrText(fee.amountInr)}${fee.early ? ` (early bird until ${until})` : ''}.`
}
