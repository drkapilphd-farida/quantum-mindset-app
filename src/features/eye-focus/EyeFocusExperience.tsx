'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Stars, starsFor } from '@/components/play/Stars'
import { saveExerciseResult } from '@/features/exercise-core/actions/exerciseResults'
import { useCurriculumDayInfo } from '@/features/thirty-day-curriculum/embeddedExerciseContext'
import { usePrefersReducedMotion } from '@/hooks/exercises/usePrefersReducedMotion'
import { useAppT, useUiLang } from '@/lib/app-i18n/client'
import { EYE_FOCUS_EXERCISE_ID, eyeFocusScore, PATH, pointAt, REST_SECONDS, signalSteps, STEP_MS } from './eyeFocus'

type Stage = 'intro' | 'follow' | 'rest' | 'done'

export function EyeFocusExperience({ onComplete }: { onComplete?: () => void }): React.JSX.Element {
  const t = useAppT()
  const lang = useUiLang()
  const day = useCurriculumDayInfo()
  const reducedMotion = usePrefersReducedMotion()
  const [stage, setStage] = useState<Stage>('intro')
  const [round, setRound] = useState(0)
  const [step, setStep] = useState(0)
  const [left, setLeft] = useState(REST_SECONDS)
  const [caught, setCaught] = useState<ReadonlySet<number>>(new Set())
  const wrong = useRef(0)
  const startedAt = useRef(0)
  // A new set of signals for every round.
  const signals = useMemo(() => signalSteps(), [round]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (stage !== 'follow') return undefined
    const id = window.setTimeout(() => (step + 1 >= PATH.length ? setStage('rest') : setStep(step + 1)), STEP_MS)
    return () => window.clearTimeout(id)
  }, [stage, step])

  useEffect(() => {
    if (stage !== 'rest') return undefined
    const id = window.setTimeout(() => (left <= 1 ? setStage('done') : setLeft(left - 1)), 1_000)
    return () => window.clearTimeout(id)
  }, [stage, left])

  const accuracy = eyeFocusScore(caught.size, signals.size, wrong.current)

  useEffect(() => {
    if (stage !== 'done') return
    void saveExerciseResult({
      exerciseId: EYE_FOCUS_EXERCISE_ID,
      score: accuracy,
      accuracyPercent: accuracy,
      levelStart: null,
      levelEnd: null,
      goodRun: 0,
      poorRun: 0,
      rounds: 1,
      durationMs: Math.round(performance.now() - startedAt.current),
      curriculumDay: day?.day ?? null,
      isReplay: day?.isReplay ?? false,
      contentLang: lang === 'bn' ? null : lang,
    }).catch(() => undefined)
  }, [stage]) // eslint-disable-line react-hooks/exhaustive-deps

  function start(): void {
    setRound((r) => r + 1)
    setStep(0)
    setLeft(REST_SECONDS)
    setCaught(new Set())
    wrong.current = 0
    startedAt.current = performance.now()
    setStage('follow')
  }

  function tap(): void {
    if (stage !== 'follow') return
    if (signals.has(step)) setCaught((prev) => new Set(prev).add(step))
    else wrong.current += 1
  }

  if (stage === 'intro')
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-sm flex-col items-center justify-center gap-5 px-6 py-10 text-center" data-eye-focus="intro">
        <span className="flex size-16 items-center justify-center rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-300">
          <Eye className="size-7" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-2xl font-bold text-foreground">{t('curriculumPlan.exercises.eye-focus')}</h1>
        <p className="text-base text-muted-foreground">{t('curriculumPlan.eye.intro')}</p>
        <p className="text-base font-semibold text-foreground">{t('curriculumPlan.eye.hint')}</p>
        <Button size="lg" className="min-h-12 w-full rounded-2xl" onClick={start} data-eye-focus-start="true">
          {t('training.shell.start')}
        </Button>
      </div>
    )

  if (stage === 'follow') {
    const { x, y } = pointAt(PATH[step]!)
    const signal = signals.has(step)
    return (
      <div className="flex h-[calc(100dvh-6.5rem)] min-h-96 flex-col gap-2 px-4 py-3 sm:h-[calc(100dvh-8rem)]" data-eye-focus="follow" data-eye-signal={signal}>
        <p className="text-center text-base font-semibold text-foreground">{t('curriculumPlan.eye.hint')}</p>
        <button type="button" onClick={tap} onContextMenu={(e) => e.preventDefault()} aria-label={t('curriculumPlan.eye.hint')} className="relative min-h-0 w-full flex-1 touch-manipulation rounded-3xl bg-muted/50 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring">
          <span
            className="absolute size-9 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              background: signal ? '#d97706' : '#6d6aa8',
              boxShadow: `0 0 0 10px ${signal ? '#d9770633' : '#6d6aa833'}`,
              transition: reducedMotion ? 'none' : 'left 700ms ease-in-out, top 700ms ease-in-out, background-color 200ms, box-shadow 200ms',
            }}
            aria-hidden="true"
          />
          {signal && caught.has(step) && (
            <span className="absolute text-xl font-bold text-emerald-600" style={{ left: `${x}%`, top: `calc(${y}% ${y > 70 ? '-' : '+'} 2.5rem)`, transform: 'translate(-50%,-50%)' }} aria-hidden="true">
              ✓
            </span>
          )}
        </button>
        <div className="h-1.5 overflow-hidden rounded-full bg-border" aria-hidden="true">
          <div className="h-full rounded-full bg-sky-500/70" style={{ width: `${((step + 1) / PATH.length) * 100}%` }} />
        </div>
      </div>
    )
  }

  if (stage === 'rest')
    return (
      <div className="play-calm mx-auto flex min-h-[60vh] max-w-sm flex-col items-center justify-center gap-4 px-6 py-10 text-center" data-eye-focus="rest">
        <h2 className="font-heading text-2xl font-bold text-foreground">{t('curriculumPlan.eye.far')}</h2>
        <p className="text-base text-muted-foreground">{t('training.eyeBreak.lookFarHint')}</p>
        <p className="font-heading text-5xl font-bold text-foreground tabular-nums">{left}</p>
        <button type="button" onClick={() => setStage('done')} className="min-h-11 px-4 text-sm font-semibold text-muted-foreground">
          {t('training.eyeBreak.skip')}
        </button>
      </div>
    )

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-sm flex-col items-center justify-center gap-5 px-6 py-10 text-center" data-eye-focus="done" data-eye-score={accuracy}>
      <Stars count={starsFor(accuracy, 100)} size={44} />
      <h2 className="font-heading text-2xl font-bold text-foreground">{t('training.shell.sessionDone')}</h2>
      <p className="text-base text-muted-foreground">{t('training.shell.correctOf', { correct: caught.size, total: signals.size })}</p>
      {onComplete !== undefined && (
        <Button size="lg" className="min-h-12 w-full rounded-2xl" onClick={onComplete} data-eye-focus-next="true">
          {t('training.shell.next')}
        </Button>
      )}
      <Button variant="outline" size="lg" className="min-h-12 w-full rounded-2xl" onClick={start}>
        {t('curriculum.pace.practiseAgain')}
      </Button>
    </div>
  )
}
