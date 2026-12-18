import type { Metadata } from 'next'
import { ProLockedScreen } from '@/components/exercises/ProLockedScreen'
import { hasQuantumSpeedReadingProAccess } from '@/lib/subscription/hasQuantumSpeedReadingProAccess'
import { ProgressiveChunkReadingExperience } from '@/features/progressive-chunk-reading/components/ProgressiveChunkReadingExperience'
import { ExerciseLockedScreen } from '@/components/exercises/ExerciseLockedScreen'
import { getExerciseAccess } from '@/lib/exercises/queries/getExerciseAccess'
import { getModuleProgress } from '@/lib/exercises/queries/getModuleProgress'
import { READING_EXPANSION_MODULE } from '@/features/quantum-speed-reading/readingExpansionModule'
import { FLASH_INTELLIGENCE_MODULE } from '@/features/flash-intelligence/flashIntelligenceModule'
import { isExerciseOpenInPlan } from '@/features/thirty-day-curriculum/planExerciseAccess'

export const metadata: Metadata = {
  title: 'Progressive Chunk Reading — Quantum Speed Reading Lab',
  description: 'Word groups appear automatically, in flow — read naturally, then answer two quick recognition questions per block.',
  robots: { index: false, follow: false },
}

const FLASH_INTELLIGENCE_EXERCISE_IDS = FLASH_INTELLIGENCE_MODULE.map((exercise) => exercise.exerciseId)

export default async function ProgressiveChunkReadingPage(): Promise<React.JSX.Element> {
  // Curriculum exercise — paid access checked on the server, like the other
  // curriculum exercise pages (it could previously be opened by URL).
  if (!(await hasQuantumSpeedReadingProAccess())) {
    return <ProLockedScreen title="Progressive Chunk Reading" />
  }

  // Progressive Chunk Reading is the entry point of Core Reading Journey™
  // (Stage 4) — it additionally requires Flash Intelligence Pack™ (Stage 3)
  // to be fully complete, mirroring every earlier cross-stage gate.
  // Day 30 of the 30-day plan: an open plan day skips the "whole Flash pack
  // first" order too (founder rule, 9 Nov 2026 — planExerciseAccess.ts).
  const openInPlan = await isExerciseOpenInPlan('progressive-chunk-reading')
  const flashPackProgress = openInPlan ? null : await getModuleProgress('quantum-speed-reading', FLASH_INTELLIGENCE_EXERCISE_IDS)
  const isFlashPackComplete = flashPackProgress === null || (flashPackProgress.totalCount > 0 && flashPackProgress.completedCount === flashPackProgress.totalCount)

  if (!isFlashPackComplete) {
    return (
      <ExerciseLockedScreen
        title="Core Reading Path"
        unlockHref="/labs/sharp-brain/word-flash"
        unlockTarget="Flash Reading Pack"
      />
    )
  }

  const access = await getExerciseAccess('quantum-speed-reading', READING_EXPANSION_MODULE, 'progressive-chunk-reading')

  if (!access.allowed) {
    return (
      <ExerciseLockedScreen
        title="Progressive Chunk Reading"
        unlockHref={access.nextExercise?.href ?? '/labs/sharp-brain'}
        unlockTarget={access.nextExercise?.title ?? null}
      />
    )
  }

  // Generated once, server-side, per request — passed down so the client's
  // first content pick matches what was already server-rendered.
  return <ProgressiveChunkReadingExperience initialSeed={Date.now()} />
}
