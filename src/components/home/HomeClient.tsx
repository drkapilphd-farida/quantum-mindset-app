'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { homeSeat } from '@/content/homeSeat'
import { BOOK_YOUR_SEAT } from '@/features/site-leads/copy'
import { openSeatSheet, trackSite, trackVisit } from '@/features/site-leads/client/track'
import { fourDayHref } from '@/content/fourDayClass'

/** Counts one visit per browser tab (see /admin/seat-leads). Renders nothing. */
export function HomeVisit({ lang }: { lang: Lang }): null {
  useEffect(() => {
    trackVisit(lang)
  }, [lang])
  return null
}

/**
 * Mobile-only bottom "Book your seat". Hidden while the hero is on screen (the hero has its own
 * button) and over the footer; shown everywhere in between.
 */
export function HomeStickyBar({ lang }: { lang: Lang }): React.JSX.Element {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let hero = true
    let footer = false
    const update = (): void => setVisible(!hero && !footer)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target.id === 'home-hero') hero = e.isIntersecting
        else if (e.target.id === 'site-footer') footer = e.isIntersecting
      }
      update()
    })
    const heroEl = document.getElementById('home-hero')
    if (heroEl !== null) io.observe(heroEl)
    else hero = false
    const footerEl = document.getElementById('site-footer')
    if (footerEl !== null) io.observe(footerEl)
    return () => io.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      data-sticky-bar
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-r21-gold/30 bg-r21-deep/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="mx-auto flex max-w-[480px] items-center gap-3">
        <span className="r21-h flex-none text-[19px] text-r21-cream">{homeSeat.sticky.label[lang]}</span>
        <a
          href={fourDayHref(lang)}
          tabIndex={visible ? 0 : -1}
          data-seat-button="sticky"
          onClick={(e) => {
            e.preventDefault()
            trackSite('cta_click', { lang, source: 'sticky' })
            openSeatSheet('sticky')
          }}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-r21-gold px-4 py-2.5 text-[16px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)]"
        >
          {BOOK_YOUR_SEAT}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
