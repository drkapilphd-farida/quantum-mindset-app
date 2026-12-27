'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, BookOpen, Check, Sparkles } from 'lucide-react'
import { track } from '@/lib/fbq'

// Small building blocks shared by the /21-day-retreat sections.

export type Accent = 'teal' | 'gold' | 'rose'

/** Static class strings per accent (Tailwind must see them whole). */
export const ACCENT: Record<Accent, { bar: string; icon: string; arrow: string; soft: string; border: string }> = {
  teal: { bar: 'bg-r21-teal', icon: 'bg-r21-teal text-white', arrow: 'text-r21-teal', soft: 'bg-r21-teal/10', border: 'border-r21-teal/30' },
  gold: { bar: 'bg-r21-gold', icon: 'bg-r21-gold text-r21-deep', arrow: 'text-r21-gold', soft: 'bg-r21-gold/15', border: 'border-r21-gold/50' },
  rose: { bar: 'bg-r21-rose', icon: 'bg-r21-rose text-white', arrow: 'text-r21-rose', soft: 'bg-r21-rose/10', border: 'border-r21-rose/30' },
}

/** Gentle fade-up when a block scrolls into view. Visible without JavaScript and for reduced-motion users. */
export function Reveal({ children, className = '', delayMs = 0 }: { children: ReactNode; className?: string; delayMs?: number }): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (el === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return
    setHidden(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry !== undefined && (entry.isIntersecting || entry.boundingClientRect.top < 0)) {
          setHidden(false)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} data-r21-hidden={hidden} style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined} className={`r21-reveal ${className}`}>
      {children}
    </div>
  )
}

export function Section({
  id,
  tone,
  labelledBy,
  className = '',
  children,
}: {
  id?: string
  tone: 'ivory' | 'sand' | 'night' | 'deep'
  labelledBy?: string
  className?: string
  children: ReactNode
}): React.JSX.Element {
  const bg = { ivory: 'bg-r21-ivory text-r21-ink r21-on-light', sand: 'bg-r21-sand text-r21-ink r21-on-light', night: 'bg-r21-night text-r21-cream', deep: 'bg-r21-deep text-r21-cream' }[tone]
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative scroll-mt-4 px-5 py-14 sm:px-8 sm:py-20 ${bg} ${className}`}>
      <div className="mx-auto max-w-[1120px]">{children}</div>
    </section>
  )
}

export function H2({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }): React.JSX.Element {
  return (
    <h2 id={id} className={`r21-h text-[28px] sm:text-[38px] ${className}`}>
      {children}
    </h2>
  )
}

/** The large gold button. 52px tall. `href` may be a payment link or WhatsApp. */
export function GoldButton({
  href,
  children,
  className = '',
  onClick,
  trackCheckout = false,
  newTab = true,
}: {
  href: string
  children: ReactNode
  className?: string
  onClick?: () => void
  /** Payment buttons: the site-wide tracker already reports InitiateCheckout for Razorpay links; this covers the WhatsApp fallback. */
  trackCheckout?: boolean
  /** false = a link inside this site (same tab). */
  newTab?: boolean
}): React.JSX.Element {
  const cls = `group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-r21-gold px-7 py-3.5 text-center text-[17px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:-translate-y-0.5 hover:bg-r21-gold-hover active:translate-y-0 ${className}`
  if (!newTab) {
    return (
      <Link href={href} {...(onClick !== undefined ? { onClick } : {})} className={cls}>
        <span>{children}</span>
        <ArrowRight className="h-5 w-5 flex-none transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (trackCheckout && href.includes('wa.me')) track('InitiateCheckout', { content_name: '21-Day Online Retreat', currency: 'INR', value: 9999 })
        onClick?.()
      }}
      className={cls}
    >
      <span>{children}</span>
      <ArrowRight className="h-5 w-5 flex-none transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  )
}

export function OutlineButton({ href, children, icon, className = '' }: { href: string; children: ReactNode; icon?: ReactNode; className?: string }): React.JSX.Element {
  return (
    <a
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-r21-night/70 bg-transparent px-6 py-3 text-center text-[16px] font-semibold leading-snug text-r21-night transition-colors hover:bg-r21-night hover:text-r21-cream ${className}`}
    >
      {icon}
      <span>{children}</span>
    </a>
  )
}

export function CheckList({ items, tone = 'light', className = '' }: { items: string[]; tone?: 'light' | 'dark'; className?: string }): React.JSX.Element {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className={`mt-[5px] flex h-6 w-6 flex-none items-center justify-center rounded-full ${tone === 'dark' ? 'bg-r21-gold text-r21-deep' : 'bg-r21-teal/15 text-r21-teal'}`}>
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ArrowList({ items, accent }: { items: string[]; accent: Accent }): React.JSX.Element {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 font-medium">
          <ArrowRight className={`mt-[7px] h-4 w-4 flex-none ${ACCENT[accent].arrow}`} strokeWidth={2.5} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Two labeled blocks: what happens in class / what you get. Used by every skill card. */
export function PointBlocks({ classLabel, classPoints, getLabel, getPoints, accent }: { classLabel: string; classPoints: string[]; getLabel: string; getPoints: string[]; accent: Accent }): React.JSX.Element {
  const block = (label: string, points: string[], Icon: typeof BookOpen): React.JSX.Element => (
    <div>
      <h4 className="r21-point-label flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-r21-night">
        <span className={`flex h-7 w-7 flex-none items-center justify-center rounded-full ${ACCENT[accent].icon}`}>
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        {label}
      </h4>
      <ul className="mt-2.5 space-y-2">
        {points.map((item) => (
          <li key={item} className="r21-point flex items-start gap-2.5 text-[16px] font-medium leading-snug">
            <ArrowRight className={`mt-[5px] h-4 w-4 flex-none ${ACCENT[accent].arrow}`} strokeWidth={2.5} aria-hidden="true" />
            <span className="min-w-0 break-words">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="space-y-5">
      {block(classLabel, classPoints, BookOpen)}
      {block(getLabel, getPoints, Sparkles)}
    </div>
  )
}

export function Pill({ icon, children, tone = 'dark' }: { icon: ReactNode; children: ReactNode; tone?: 'dark' | 'light' }): React.JSX.Element {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[14px] font-semibold leading-snug sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[15.5px] ${
        tone === 'dark' ? 'border-r21-gold/50 bg-white/[0.07] text-r21-cream' : 'border-r21-night/15 bg-white text-r21-ink shadow-sm'
      }`}
    >
      <span className="flex-none text-r21-gold" aria-hidden="true">
        {icon}
      </span>
      {children}
    </span>
  )
}
