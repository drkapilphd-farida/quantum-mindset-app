'use client'

import { useEffect, useState } from 'react'
import { GoldButton } from './ui'

// Mobile-only bottom CTA. Appears once the hero has scrolled out of view and
// hides while the Fee section, the final CTA or the footer is on screen.
export function StickyBar({ label, button, href, note }: { label: string; button: string; href: string; note?: string }): React.JSX.Element {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const state = { hero: true, fee: false, final: false, footer: false }
    const update = (): void => setVisible(!state.hero && !state.fee && !state.final && !state.footer)
    const targets: [keyof typeof state, string][] = [
      ['hero', 'r21-hero'],
      ['fee', 'r21-fee'],
      ['final', 'r21-final'],
      ['footer', 'r21-footer'],
    ]
    const observers = targets.flatMap(([key, id]) => {
      const el = document.getElementById(id)
      if (el === null) return []
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry === undefined) return
          state[key] = entry.isIntersecting
          update()
        },
        { threshold: key === 'hero' ? 0.05 : 0.15 },
      )
      io.observe(el)
      return [io]
    })
    return () => observers.forEach((io) => io.disconnect())
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-r21-gold/30 bg-r21-deep/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 md:hidden ${visible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="mx-auto flex max-w-[480px] items-center gap-3">
        <span className="r21-h flex-none text-[22px] text-r21-cream">{label}</span>
        <GoldButton href={href} trackCheckout className="min-h-[48px] flex-1 !px-4 !py-2.5 !text-[16px]">
          {button}
        </GoldButton>
      </div>
      {note !== undefined && <p className="mx-auto mt-1.5 max-w-[480px] text-center text-[12.5px] leading-snug text-r21-cream-dim">{note}</p>}
    </div>
  )
}
