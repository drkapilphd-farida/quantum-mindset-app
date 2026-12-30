'use client'

import { useCallback, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { LoadingSkeleton } from '@/components/play/LoadingSkeleton'
import { programs } from '@/config/site.config'
import { useCurriculumDayInfo } from '@/features/thirty-day-curriculum/embeddedExerciseContext'
import { useAppT, useUiLang } from '@/lib/app-i18n/client'
import { siteLangFor } from '@/lib/app-i18n/languages'
import { getFlipReadingContent } from './actions'
import { FLIP_DAYS } from './flipDays'
import { FlipReadingPlayer, type FlipReadingContent, type GivenChapter } from './FlipReadingPlayer'

// Flip Reading as a step: of a plan day (that day's book, from flipDays.ts) or
// of Chapter & Book (`given`: the learner's own chapter). Fills the space
// under the day player's header.
export function FlipReadingStep({ onComplete, given = null }: { onComplete: () => void; given?: GivenChapter | null }): React.JSX.Element {
  const t = useAppT()
  const uiLang = useUiLang()
  const day = useCurriculumDayInfo()
  const [content, setContent] = useState<FlipReadingContent | null>(null)
  const [failed, setFailed] = useState(false)
  const load = useCallback(() => {
    setFailed(false)
    getFlipReadingContent()
      .then(setContent)
      .catch(() => setFailed(true))
  }, [])
  useEffect(load, [load])

  if (failed)
    return (
      <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
        <p role="alert" className="text-base text-foreground">
          {t('curriculum.pace.error')}
        </p>
        <Button size="lg" className="min-h-12 rounded-full" onClick={load}>
          {t('common.actions.retry')}
        </Button>
      </div>
    )
  if (content === null) return <LoadingSkeleton />
  return (
    <FlipReadingPlayer
      {...content}
      lang={siteLangFor(uiLang)}
      uiLang={uiLang}
      plansHref={programs.sharpBrain.url}
      notSavedText={t('curriculumPlan.flip.notSaved')}
      assign={given === null && day !== null ? (FLIP_DAYS[day.day] ?? null) : null}
      given={given}
      day={day}
      onDone={onComplete}
      className={`flex min-h-96 flex-col ${day === null ? 'h-dvh' : 'h-full'}`}
    />
  )
}
