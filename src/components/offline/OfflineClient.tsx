'use client'

import { useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import type { Lang } from '@/lib/i18n'
import { trackSite, trackVisit } from '@/features/site-leads/client/track'

/** Counts one visit per browser tab. Renders nothing. */
export function OfflineVisit({ lang }: { lang: Lang }): null {
  useEffect(() => {
    trackVisit(lang)
  }, [lang])
  return null
}

/** Scrolls to the form (and counts the tap). */
export function OfflineHeroButton({ label, lang }: { label: string; lang: Lang }): React.JSX.Element {
  return (
    <a
      href="#interest"
      data-cta
      onClick={() => trackSite('cta_click', { lang })}
      className="group inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-r21-gold px-8 py-3.5 text-center text-[18px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:-translate-y-0.5 hover:bg-r21-gold-hover sm:w-auto sm:min-w-[280px]"
    >
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 flex-none" aria-hidden="true" />
    </a>
  )
}
