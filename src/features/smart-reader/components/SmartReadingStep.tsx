'use client'

import { useCurriculumDayInfo } from '@/features/thirty-day-curriculum/embeddedExerciseContext'
import { useAppT, useUiLang } from '@/lib/app-i18n/client'
import { siteLangFor } from '@/lib/app-i18n/languages'
import { LIBRARY } from '../library'
import type { GuideLevel } from '../reader'
import { SmartReader } from './SmartReader'

/** Smart Reading in the 30-day plan: a new passage each time, the guide taking in more at each level. */
const BY_DAY: Readonly<Record<number, { level: GuideLevel; passage: number }>> = {
  4: { level: 1, passage: 0 },
  10: { level: 2, passage: 1 },
  17: { level: 3, passage: 2 },
  24: { level: 4, passage: 3 },
  27: { level: 4, passage: 4 },
}

export function SmartReadingStep({ onComplete, onExit }: { onComplete: () => void; onExit?: () => void }): React.JSX.Element {
  const t = useAppT()
  const library = LIBRARY[siteLangFor(useUiLang())]
  const { level, passage } = BY_DAY[useCurriculumDayInfo()?.day ?? 4] ?? { level: 1, passage: 0 }
  const chosen = library[passage % library.length]!
  return <SmartReader title={chosen.title} sections={chosen.sections} source="library" sourceRef={chosen.id} level={level} finishLabel={t('training.reader.finish')} onFinished={() => onComplete()} onExit={() => onExit?.()} />
}
