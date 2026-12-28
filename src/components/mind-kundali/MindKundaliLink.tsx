'use client'

import Link from 'next/link'
import type { Lang } from '@/lib/i18n'
import type { MindKundaliPlacement } from '@/content/mindKundali'
import { trackGaEvent } from '@/lib/analytics/ga4'

export function MindKundaliLink({ href, placement, lang, children }: { href: string; placement: MindKundaliPlacement; lang: Lang; children: React.ReactNode }): React.JSX.Element {
  return (
    <Link
      href={href}
      onClick={() => trackGaEvent('mind_kundali_click', { location: placement, lang })}
      className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-[#ff7d61] px-8 text-[18px] font-bold text-[#1a1440] transition-colors hover:bg-[#ff9179] sm:w-auto"
      data-mind-kundali-link={placement}
    >
      {children}
    </Link>
  )
}
