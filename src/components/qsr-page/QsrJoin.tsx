'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { QSR_CLASS_DATES_ISO, type QsrContent, type QsrLang } from '@/content/qsrPage'
import { qsrText } from '@/content/qsrText'
import { startSharpBrainCheckout, type CheckoutResult } from '@/features/sharp-brain-enrol/actions'
import { trackGaEvent } from '@/lib/analytics/ga4'
import { trackInitiateCheckout } from '@/lib/analytics/conversions'
import { readUtmParams } from '@/lib/analytics/utm'

// The one "₹9,999 में जुड़ें" button of the page. Every button opens the same small sheet
// (email + name); the server decides the price and creates the Razorpay link (checkout is
// the existing startSharpBrainCheckout; this page only picks the batch).

type JoinCtx = { open: (location: string) => void; lang: QsrLang; qsr: QsrContent }
const Ctx = createContext<JoinCtx | null>(null)

export function useJoin(): JoinCtx {
  const v = useContext(Ctx)
  if (v === null) throw new Error('useJoin must be used inside QsrJoinProvider')
  return v
}

const BUTTON =
  'group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-r21-gold px-7 py-3.5 text-center text-[17px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:-translate-y-0.5 hover:bg-r21-gold-hover active:translate-y-0'

export function QsrJoinProvider({ lang, children }: { lang: QsrLang; children: React.ReactNode }): React.JSX.Element {
  const [location, setLocation] = useState<string | null>(null)
  const open = useCallback((where: string) => setLocation(where), [])
  const close = useCallback(() => setLocation(null), [])
  const value = useMemo(() => ({ open, lang, qsr: qsrText(lang) }), [open, lang])
  return (
    <Ctx.Provider value={value}>
      {children}
      {location !== null && <JoinSheet location={location} onClose={close} />}
    </Ctx.Provider>
  )
}

export function JoinButton({ location, className = '', label }: { location: string; className?: string; label?: string }): React.JSX.Element {
  const { open, qsr } = useJoin()
  return (
    <button type="button" data-cta data-join={location} onClick={() => open(location)} className={`${BUTTON} ${className}`}>
      <span>{label ?? qsr.ui.join}</span>
      <ArrowRight className="h-5 w-5 flex-none transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </button>
  )
}

/** The button with its one small line under it. */
export function JoinBlock({ location, tone = 'light', className = '' }: { location: string; tone?: 'light' | 'dark'; className?: string }): React.JSX.Element {
  const { qsr } = useJoin()
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <JoinButton location={location} className="w-full sm:w-auto sm:min-w-[300px]" />
      <p className={`mt-3 text-[15px] ${tone === 'dark' ? 'text-r21-cream-dim' : 'text-r21-muted'}`}>{qsr.hero.small}</p>
    </div>
  )
}

function JoinSheet({ location, onClose }: { location: string; onClose: () => void }): React.JSX.Element {
  const { qsr, lang } = useJoin()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<Exclude<CheckoutResult, { ok: true }>['reason'] | null>(null)
  const first = useRef<HTMLInputElement>(null)

  useEffect(() => {
    first.current?.focus()
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  async function submit(e: React.FormEvent): Promise<void> {
    e.preventDefault()
    setPending(true)
    setError(null)
    const batch = QSR_CLASS_DATES_ISO[0]
    trackInitiateCheckout('Quantum Speed Reading 30-Day Program', 9999)
    trackGaEvent('razorpay_checkout_click', { location: `qsr_page_${location}`, offer: 'regular', batch, lang })
    const from = `qsr_page_${location}`.toLowerCase().replace(/[^a-z0-9_-]/g, '_').slice(0, 60)
    const result = await startSharpBrainCheckout({ batch, email, name, utm: readUtmParams(), from })
    if (result.ok) {
      window.location.assign(result.url)
      return
    }
    setPending(false)
    setError(result.reason)
  }

  const input = 'mt-1 w-full rounded-xl border border-r21-night/20 bg-white px-4 py-3 text-[16px] text-r21-ink focus:border-r21-gold focus:outline-none focus:ring-2 focus:ring-r21-gold/40'
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="qsr-join-title" data-join-sheet className="r21 relative w-full max-w-[460px] rounded-t-3xl bg-r21-ivory p-6 text-r21-ink shadow-2xl sm:rounded-3xl sm:p-8">
        <button type="button" onClick={onClose} aria-label={qsr.join.close} className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-r21-night hover:bg-r21-night/10">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <h2 id="qsr-join-title" className="r21-h text-[26px]">{qsr.join.title}</h2>
        <p className="r21-body mt-1 text-r21-muted">{qsr.join.sub}</p>
        <form onSubmit={(e) => void submit(e)} className="mt-5 space-y-4">
          <label className="block">
            <span className="text-[15px] font-semibold">{qsr.join.email}</span>
            <input ref={first} type="email" required autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            <span className="mt-1 block text-[13.5px] text-r21-muted">{qsr.join.why}</span>
          </label>
          <label className="block">
            <span className="text-[15px] font-semibold">{qsr.join.name}</span>
            <input type="text" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={input} />
          </label>
          {error !== null && (
            <p role="alert" className="rounded-xl bg-r21-rose/10 px-4 py-3 text-[15px] font-medium text-r21-ink">{qsr.join.errors[error]}</p>
          )}
          <button type="submit" disabled={pending} className={`${BUTTON} w-full disabled:opacity-60`}>
            <span>{pending ? qsr.join.pending : qsr.join.submit}</span>
          </button>
          <p className="text-center text-[14px] text-r21-muted">{qsr.ui.payNote}</p>
        </form>
      </div>
    </div>
  )
}

/** Mobile-only bottom bar: shows only when no other [data-cta] button and no [data-hide-sticky] block (the demo) is on screen, and not over the footer. */
export function QsrStickyBar(): React.JSX.Element {
  const { open, qsr } = useJoin()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScreen = new Set<Element>()
    let footer = false
    const update = (): void => setVisible(onScreen.size === 0 && !footer)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target.id === 'r21-footer') footer = e.isIntersecting
          else if (e.isIntersecting) onScreen.add(e.target)
          else onScreen.delete(e.target)
        }
        update()
      },
      { rootMargin: '0px 0px -76px 0px', threshold: 0 },
    )
    document.querySelectorAll('[data-cta], [data-hide-sticky]').forEach((el) => io.observe(el))
    const f = document.getElementById('r21-footer')
    if (f !== null) io.observe(f)
    return () => io.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      data-sticky-bar
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-r21-gold/30 bg-r21-deep/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="mx-auto flex max-w-[480px] items-center gap-3">
        <span className="r21-h flex-none text-[22px] text-r21-cream">{qsr.ui.stickyLabel}</span>
        <button type="button" tabIndex={visible ? 0 : -1} onClick={() => open('sticky')} className={`${BUTTON} min-h-[48px] flex-1 !px-4 !py-2.5 !text-[16px]`}>
          <span>{qsr.ui.stickyButton}</span>
        </button>
      </div>
    </div>
  )
}
