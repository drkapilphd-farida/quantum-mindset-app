import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { programs } from '@/config/site.config'
import { loadFlipReadingContent } from '@/features/flip-reading/content'
import { FlipReadingPlayer } from '@/features/flip-reading/FlipReadingPlayer'
import { siteLangFor } from '@/lib/app-i18n/languages'
import { getAppT } from '@/lib/app-i18n/server'

export const metadata: Metadata = { title: 'Flip Reading — Quantum Speed Reading', robots: { index: false, follow: false } }

// Questions about the learner's own book are made by a server action on this
// route: room for one AI call plus one retry (see generateChapterMap).
export const maxDuration = 60

export default async function FlipReadingPage(): Promise<React.JSX.Element> {
  const [content, { t, lang }] = await Promise.all([loadFlipReadingContent(), getAppT()])
  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-background">
      <div className="flex min-h-12 shrink-0 items-center border-b px-2">
        <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t('nav.dashboard')}
        </Link>
      </div>
      <FlipReadingPlayer {...content} lang={siteLangFor(lang)} uiLang={lang} plansHref={programs.sharpBrain.url} notSavedText={t('curriculumPlan.flip.notSaved')} />
    </div>
  )
}
