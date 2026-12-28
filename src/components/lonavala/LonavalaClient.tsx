'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { lonavala } from '@/content/lonavala'
import { readUtmParams } from '@/lib/analytics/utm'
import { whatsappHref } from '@/config/retreat21'
import { StickyBar } from '@/components/retreat21/StickyBar'
import { submitLonavalaLead } from '@/features/site-leads/actions'
import { currentPagePath, trackSite, trackVisit } from '@/features/site-leads/client/track'

/** Counts one visit per browser tab. Renders nothing. */
export function LonavalaVisit({ lang }: { lang: Lang }): null {
  useEffect(() => {
    trackVisit(lang)
  }, [lang])
  return null
}

/** Scrolls to the form (and counts the tap). */
export function LonavalaHeroButton({ label, lang }: { label: string; lang: Lang }): React.JSX.Element {
  return (
    <a
      href="#r21-fee"
      data-cta
      onClick={() => trackSite('cta_click', { lang, source: 'lonavala' })}
      className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-r21-gold px-8 py-3.5 text-center text-[18px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:-translate-y-0.5 hover:bg-r21-gold-hover sm:w-auto sm:min-w-[280px]"
    >
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 flex-none" aria-hidden="true" />
    </a>
  )
}

const field = 'mt-1.5 block min-h-[52px] w-full rounded-xl border-2 border-r21-night/20 bg-white px-4 text-[17px] text-r21-ink outline-none focus:border-r21-gold focus:ring-2 focus:ring-r21-gold/40'

/** Name + WhatsApp number. Saved as kind "lonavala" (shown on its own in the admin). No payment. */
export function LonavalaForm({ lang }: { lang: Lang }): React.JSX.Element {
  const f = lonavala.form
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [opened, setOpened] = useState(false)
  const [error, setError] = useState<{ field: 'name' | 'phone' | 'generic'; text: string } | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError(null)
    const result = await submitLonavalaLead({
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      website: String(form.get('website') ?? ''),
      source: 'lonavala',
      lang,
      page: currentPagePath(),
      utm: readUtmParams(),
    }).catch(() => ({ success: false as const, field: 'generic' as const }))
    setBusy(false)
    if (result.success) {
      trackSite('form_submit', { lang, source: 'lonavala' })
      setDone(true)
      return
    }
    const key = result.field === 'name' || result.field === 'phone' ? result.field : 'generic'
    setError({ field: key, text: f.errors[key][lang] })
  }

  if (done) {
    return (
      <div className="rounded-3xl border-2 border-r21-gold/60 bg-white p-7 text-center" data-lonavala-done role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
          <Check className="h-8 w-8" strokeWidth={3} aria-hidden="true" />
        </span>
        <h3 className="r21-h mt-4 text-[26px]">{f.doneTitle[lang]}</h3>
        <p className="r21-body mt-2 text-r21-muted">{f.doneText[lang]}</p>
        <a href={whatsappHref(lonavala.waMessage)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-r21-gold px-6 text-[17px] font-semibold text-r21-deep hover:bg-r21-gold-hover">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          {f.doneWhatsApp[lang]}
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={(e) => void onSubmit(e)} noValidate className="rounded-3xl border border-r21-night/10 bg-white p-6 shadow-[0_10px_40px_-18px_rgba(27,31,74,0.25)] sm:p-8" data-lonavala-form>
      <p className="r21-body text-r21-muted">{f.sub[lang]}</p>
      <label className="mt-5 block text-[16px] font-semibold">
        {f.name[lang]}
        <input name="name" type="text" autoComplete="name" required maxLength={100} aria-invalid={error?.field === 'name'} onFocus={() => {
          if (opened) return
          setOpened(true)
          trackSite('form_open', { lang, source: 'lonavala' })
        }} className={field} />
      </label>
      <label className="mt-4 block text-[16px] font-semibold">
        {f.phone[lang]}
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder={f.phoneHint[lang]} aria-invalid={error?.field === 'phone'} className={field} />
      </label>
      {/* Honeypot: people never see or fill this. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {error !== null && (
        <p role="alert" className="mt-3 rounded-lg bg-r21-rose/10 px-3 py-2 text-[15.5px] font-medium text-[#8a2347]" data-lonavala-error>
          {error.text}
        </p>
      )}
      <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-r21-gold px-6 text-[18px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-colors hover:bg-r21-gold-hover disabled:opacity-70" data-lonavala-submit>
        {busy ? f.sending[lang] : f.submit[lang]}
      </button>
    </form>
  )
}

/** Mobile bottom button: shown after the hero, hidden while the form is on screen. Counts the tap. */
export function LonavalaSticky({ lang }: { lang: Lang }): React.JSX.Element {
  return <StickyBar label={lonavala.sticky.label[lang]} button={lonavala.hero.cta[lang]} href="#r21-fee" onTap={() => trackSite('cta_click', { lang, source: 'lonavala' })} />
}
