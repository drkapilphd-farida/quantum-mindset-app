'use client'

import { ArrowRight } from 'lucide-react'
import { fourDayHref } from '@/content/fourDayClass'
import { BOOK_YOUR_SEAT } from '../copy'
import type { SeatSource } from '../schema'
import { openSeatSheet, trackSite } from './track'
import { useLanguage } from '@/context/LanguageContext'

// Every "Book your seat" button on the page. With JavaScript it opens the form right here (one tap);
// without it the link still goes to /4-day-class. `data-cta` lets the sticky bar know a button is on screen.
export function SeatButton({ source, className = '', label = BOOK_YOUR_SEAT, arrow = true }: { source: SeatSource; className?: string; label?: string; arrow?: boolean }): React.JSX.Element {
  const { lang } = useLanguage()
  return (
    <a
      href={fourDayHref(lang)}
      data-cta
      data-seat-button={source}
      onClick={(e) => {
        e.preventDefault()
        trackSite('cta_click', { lang, source })
        openSeatSheet(source)
      }}
      className={`group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-r21-gold px-8 py-3.5 text-center text-[18px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:-translate-y-0.5 hover:bg-r21-gold-hover active:translate-y-0 ${className}`}
    >
      <span>{label}</span>
      {arrow && <ArrowRight className="h-5 w-5 flex-none transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
    </a>
  )
}
