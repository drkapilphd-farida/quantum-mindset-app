'use client'

import { useCurriculumDayInfo } from '@/features/thirty-day-curriculum/embeddedExerciseContext'
import { BlinkRecallGlimpse, MultiWordFlashGlimpse, PeripheralFlashGlimpse, RapidVisualSpanGlimpse } from './GlimpseExperiences'

// "Quick Glance": the four flash warm-ups as one step, taking turns through
// the plan so it is a little different each time. Each keeps its own level.
const TURNS = [RapidVisualSpanGlimpse, MultiWordFlashGlimpse, BlinkRecallGlimpse, PeripheralFlashGlimpse] as const
const TURN_BY_DAY: Readonly<Record<number, number>> = { 5: 0, 13: 1, 20: 2, 25: 3 }

export function QuickGlance({ onComplete, onExit }: { onComplete: () => void; onExit?: () => void }): React.JSX.Element {
  const day = useCurriculumDayInfo()?.day ?? 5
  const Glance = TURNS[TURN_BY_DAY[day] ?? day % TURNS.length]!
  return <Glance onComplete={() => onComplete()} {...(onExit !== undefined ? { onExit } : {})} />
}
