import type { Metadata } from 'next'
import { programs } from '@/config/site.config'
import { flipBooksFor } from '@/features/flip-reading/books'
import { FlipReadingPlayer } from '@/features/flip-reading/FlipReadingPlayer'
import { getFlipReadingBest } from '@/features/flip-reading/getFlipReadingBest'
import { siteLangFor } from '@/lib/app-i18n/languages'
import { getAppLang } from '@/lib/app-i18n/server'
import { hasQuantumSpeedReadingProAccess } from '@/lib/subscription/hasQuantumSpeedReadingProAccess'

export const metadata: Metadata = { title: 'Flip Reading — Quantum Speed Reading', robots: { index: false, follow: false } }

const TEXT = {
  hi: { back: 'डैशबोर्ड', notSaved: 'यह नतीजा आपके account में save नहीं हो पाया।' },
  en: { back: 'Dashboard', notSaved: 'This result could not be saved to your account.' },
} as const

export default async function FlipReadingPage(): Promise<React.JSX.Element> {
  const [hasAccess, best, appLang] = await Promise.all([hasQuantumSpeedReadingProAccess(), getFlipReadingBest(), getAppLang()])
  const lang = siteLangFor(appLang)
  return (
    <FlipReadingPlayer
      {...flipBooksFor(hasAccess)}
      hasAccess={hasAccess}
      best={best}
      lang={lang}
      backLabel={TEXT[lang].back}
      notSavedText={TEXT[lang].notSaved}
      plansHref={programs.sharpBrain.url}
    />
  )
}
