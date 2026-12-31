'use client'

import { useEffect, useState } from 'react'
import { GoldButton } from '@/components/retreat21/ui'
import { useLanguage } from '@/context/LanguageContext'
import { openSeatSheet, trackSite } from '@/features/site-leads/client/track'

// Mobile-only bottom button. It shows only when NO other button of the page ([data-cta]) is on
// screen (and not over the footer), so a visitor never sees two of the same button.
export function ClassStickyBar({ label, button, href, seat = false }: { label: string; button: string; href: string; seat?: boolean }): React.JSX.Element {
  const { lang } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScreen = new Set<Element>()
    let footer = false
    const update = (): void => setVisible(onScreen.size === 0 && !footer)
    // The bar itself is ~72px tall: a button hidden behind it does not count as on screen.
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
    document.querySelectorAll('[data-cta]').forEach((el) => io.observe(el))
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
        <span className="r21-h flex-none text-[20px] text-r21-cream">{label}</span>
        {seat ? (
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            data-seat-button="sticky"
            onClick={() => {
              trackSite('cta_click', { lang, source: 'sticky' })
              openSeatSheet('sticky')
            }}
            className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-r21-gold px-4 py-2.5 text-[16px] font-semibold text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)]"
          >
            {button}
          </button>
        ) : (
          <GoldButton href={href} className="min-h-[48px] flex-1 !px-4 !py-2.5 !text-[16px]">
            {button}
          </GoldButton>
        )}
      </div>
    </div>
  )
}
