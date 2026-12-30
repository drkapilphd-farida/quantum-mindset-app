import { z } from 'zod'
import type { SaveExerciseResultInput } from '@/features/exercise-core/actions/exerciseResults'
import { FLIP_READING_EXERCISE_ID } from './books'

// What the player sends when a session ends. Only numbers and the book's id:
// a learner's own book, its name and its text never leave the phone.
const ResultMessageSchema = z.object({
  type: z.literal('result'),
  book: z.string().regex(/^[a-z]{2,20}$/),
  score: z.number().min(0).max(100),
  mode: z.enum(['starter', 'advance']),
  wpm: z.number().min(0).max(5000),
  lang: z.enum(['hi', 'en']),
  ms: z.number().min(0),
})

export function toExerciseResult(message: unknown): SaveExerciseResultInput | null {
  const parsed = ResultMessageSchema.safeParse(message)
  if (!parsed.success) return null
  const { book, score, mode, wpm, lang, ms } = parsed.data
  return {
    exerciseId: FLIP_READING_EXERCISE_ID,
    score: Math.round(score),
    accuracyPercent: Math.round(score),
    levelStart: null,
    levelEnd: null,
    goodRun: 0,
    poorRun: 0,
    rounds: null,
    durationMs: Math.min(86_400_000, Math.round(ms)),
    curriculumDay: null,
    isReplay: false,
    contentLang: lang,
    extra: { book, mode, ...(wpm > 0 ? { wpm: Math.round(wpm) } : {}) },
  }
}
