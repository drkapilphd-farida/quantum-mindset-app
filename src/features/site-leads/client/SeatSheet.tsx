'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Check, MessageCircle } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { readUtmParams } from '@/lib/analytics/utm'
import { whatsappHref } from '@/config/retreat21'
import { FOUR_DAY_WA_MESSAGE } from '@/content/fourDayClass'
import { batchLabelEn, batchLabelHi, nextBatch } from '@/lib/fourDayBatch'
import { submitSeatLead } from '../actions'
import { SEAT_COPY } from '../copy'
import type { SeatSource } from '../schema'
import { SEAT_OPEN_EVENT, currentPagePath, trackSite } from './track'

// The "Book your seat" form: a name and a WhatsApp number, nothing else. It opens over whatever
// page the visitor is on (so button → form is ONE tap), from any "Book your seat" button.
// Mounted once by SiteNav.

const field = 'mt-1.5 block min-h-[52px] w-full rounded-xl border-2 border-r21-night/20 bg-white px-4 text-[17px] text-r21-ink outline-none focus:border-r21-gold focus:ring-2 focus:ring-r21-gold/40'

export default function SeatSheet(): React.JSX.Element | null {
  const { lang } = useLanguage()
  const c = SEAT_COPY[lang]
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<{ field: 'name' | 'phone' | 'generic'; text: string } | null>(null)
  const sourceRef = useRef<SeatSource>('other')
  const nameRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<Element | null>(null)

  const show = useCallback(
    (source: SeatSource) => {
      sourceRef.current = source
      returnFocus.current = document.activeElement
      setDone(false)
      setError(null)
      setOpen(true)
      trackSite('form_open', { lang, source })
    },
    [lang],
  )

  useEffect(() => {
    const onOpen = (e: Event): void => show((e as CustomEvent<SeatSource>).detail)
    window.addEventListener(SEAT_OPEN_EVENT, onOpen)
    return () => window.removeEventListener(SEAT_OPEN_EVENT, onOpen)
  }, [show])

  const close = useCallback(() => {
    setOpen(false)
    if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nameRef.current?.focus()
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || panelRef.current === null) return
      const items = [...panelRef.current.querySelectorAll<HTMLElement>('button, input, a[href]')].filter((el) => !el.hasAttribute('disabled') && el.tabIndex !== -1)
      const first = items[0]
      const last = items[items.length - 1]
      if (first === undefined || last === undefined) return
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  if (!open) return null

  async function onSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    if (busy) return
    const form = new FormData(e.currentTarget)
    const batch = nextBatch(new Date())
    setBusy(true)
    setError(null)
    const result = await submitSeatLead({
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      website: String(form.get('website') ?? ''),
      source: sourceRef.current,
      lang,
      page: currentPagePath(),
      batch: lang === 'hi' ? batchLabelHi(batch) : batchLabelEn(batch),
      utm: readUtmParams(),
    }).catch(() => ({ success: false as const, field: 'generic' as const }))
    setBusy(false)
    if (result.success) {
      trackSite('form_submit', { lang, source: sourceRef.current })
      setDone(true)
      return
    }
    const key = result.field === 'name' || result.field === 'phone' ? result.field : 'generic'
    setError({ field: key, text: c.errors[key] })
  }

  // A portal on <body>: inside the header (backdrop-blur) "fixed" would be measured from the header, not the screen.
  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center" data-seat-sheet>
      <button type="button" aria-label={c.close} tabIndex={-1} onClick={close} className="absolute inset-0 bg-r21-deep/70 backdrop-blur-[2px]" />
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby="seat-title" lang={lang} className="relative max-h-[100dvh] w-full max-w-[460px] overflow-y-auto rounded-t-3xl bg-r21-ivory px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-5 text-r21-ink shadow-2xl sm:rounded-3xl sm:px-7 sm:pb-7 sm:pt-6">
        <button type="button" onClick={close} aria-label={c.close} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-r21-ink/70 hover:bg-r21-night/10" data-seat-close>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {done ? (
          <div className="py-4 text-center" data-seat-done>
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-r21-teal/15 text-r21-teal">
              <Check className="h-8 w-8" strokeWidth={3} aria-hidden="true" />
            </span>
            <h2 id="seat-title" className="mt-4 text-[24px] font-semibold leading-tight">{c.doneTitle}</h2>
            <p className="mt-2 text-[17px] leading-relaxed text-r21-muted">{c.doneText}</p>
            <a href={whatsappHref(FOUR_DAY_WA_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-r21-gold px-6 text-[17px] font-semibold text-r21-deep hover:bg-r21-gold-hover">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {c.doneWhatsApp}
            </a>
            <button type="button" onClick={close} className="mt-3 min-h-[44px] text-[16px] font-semibold text-r21-night underline underline-offset-4">
              {c.close}
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void onSubmit(e)} noValidate>
            <h2 id="seat-title" className="pr-10 text-[26px] font-semibold leading-tight">{c.title}</h2>
            <p className="mt-1 text-[16px] text-r21-muted">{c.sub}</p>

            <label className="mt-5 block text-[16px] font-semibold">
              {c.name}
              <input ref={nameRef} name="name" type="text" autoComplete="name" required maxLength={100} aria-invalid={error?.field === 'name'} className={field} />
            </label>
            <label className="mt-4 block text-[16px] font-semibold">
              {c.phone}
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder={c.phoneHint} aria-invalid={error?.field === 'phone'} className={field} />
            </label>
            {/* Honeypot: people never see or fill this. */}
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

            {error !== null && (
              <p role="alert" className="mt-3 rounded-lg bg-r21-rose/10 px-3 py-2 text-[15.5px] font-medium text-[#8a2347]" data-seat-error>
                {error.text}
              </p>
            )}

            <button type="submit" disabled={busy} className="mt-5 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-r21-gold px-6 text-[18px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-colors hover:bg-r21-gold-hover disabled:opacity-70" data-seat-submit>
              {busy ? c.sending : c.submit}
            </button>
            <p className="mt-3 text-center text-[15px] text-r21-muted">{c.note}</p>
          </form>
        )}
      </div>
    </div>,
    document.body,
  )
}
