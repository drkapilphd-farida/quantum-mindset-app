'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { CITIES, offline } from '@/content/offline'
import { readUtmParams } from '@/lib/analytics/utm'
import { submitOfflineLead } from '@/features/site-leads/actions'
import { currentPagePath, trackSite } from '@/features/site-leads/client/track'

// /offline: name, WhatsApp number, city, consent. No payment. Saved to site_leads (kind "offline").

const OTHER = '__other__'
const field = 'mt-1.5 block min-h-[52px] w-full rounded-xl border-2 border-r21-night/20 bg-white px-4 text-[17px] text-r21-ink outline-none focus:border-r21-gold focus:ring-2 focus:ring-r21-gold/40'

export function OfflineForm({ lang }: { lang: Lang }): React.JSX.Element {
  const f = offline.form
  const [cityChoice, setCityChoice] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<{ field: keyof typeof f.errors; text: string } | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    const city = cityChoice === OTHER ? String(form.get('cityOther') ?? '') : cityChoice
    setBusy(true)
    setError(null)
    const result = await submitOfflineLead({
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      city,
      consent: form.get('consent') === 'on',
      website: String(form.get('website') ?? ''),
      lang,
      page: currentPagePath(),
      utm: readUtmParams(),
    }).catch(() => ({ success: false as const, field: 'generic' as const }))
    setBusy(false)
    if (result.success) {
      trackSite('form_submit', { lang })
      setDone(true)
      return
    }
    setError({ field: result.field, text: f.errors[result.field][lang] })
  }

  if (done) {
    return (
      <div className="rounded-3xl border-2 border-r21-gold/60 bg-white p-7 text-center" data-offline-done role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
          <Check className="h-8 w-8" strokeWidth={3} aria-hidden="true" />
        </span>
        <h3 className="r21-h mt-4 text-[26px]">{f.doneTitle[lang]}</h3>
        <p className="r21-body mt-2 text-r21-muted">{f.doneText[lang]}</p>
      </div>
    )
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} noValidate className="rounded-3xl border border-r21-night/10 bg-white p-5 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-7" data-offline-form>
      <label className="block text-[16px] font-semibold">
        {f.name[lang]}
        <input name="name" type="text" autoComplete="name" required maxLength={100} aria-invalid={error?.field === 'name'} className={field} />
      </label>
      <label className="mt-4 block text-[16px] font-semibold">
        {f.phone[lang]}
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} aria-invalid={error?.field === 'phone'} className={field} />
      </label>
      <label className="mt-4 block text-[16px] font-semibold">
        {f.city[lang]}
        <select name="city" value={cityChoice} onChange={(e) => setCityChoice(e.target.value)} required aria-invalid={error?.field === 'city'} className={field}>
          <option value="" disabled>{f.chooseCity[lang]}</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
          <option value={OTHER}>{offline.cities.other[lang]}</option>
        </select>
      </label>
      {cityChoice === OTHER && (
        <label className="mt-3 block text-[16px] font-semibold">
          <span className="sr-only">{f.city[lang]}</span>
          <input name="cityOther" type="text" autoComplete="address-level2" required maxLength={100} placeholder={f.otherPlaceholder[lang]} aria-invalid={error?.field === 'city'} className={field} />
        </label>
      )}
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-[16px] leading-snug">
        <input name="consent" type="checkbox" required className="mt-1 h-6 w-6 flex-none accent-[#e8a33d]" aria-invalid={error?.field === 'consent'} />
        <span>{f.consent[lang]}</span>
      </label>
      {/* Honeypot: people never see or fill this. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {error !== null && (
        <p role="alert" className="mt-4 rounded-lg bg-r21-rose/10 px-3 py-2 text-[15.5px] font-medium text-[#8a2347]" data-offline-error>
          {error.text}
        </p>
      )}
      <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-r21-gold px-6 text-[18px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-colors hover:bg-r21-gold-hover disabled:opacity-70" data-offline-submit>
        {busy ? f.sending[lang] : f.submit[lang]}
      </button>
      <p className="mt-3 text-center text-[15px] text-r21-muted">{f.sub[lang]}</p>
    </form>
  )
}
