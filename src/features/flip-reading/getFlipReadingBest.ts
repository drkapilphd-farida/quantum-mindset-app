import { createClient } from '@/lib/supabase/server'
import { logger } from '@/lib/logger'
import { FLIP_READING_EXERCISE_ID } from './books'

/** The signed-in learner's best score for each book, from exercise_results. Empty when signed out or on error. */
export async function getFlipReadingBest(): Promise<Record<string, number>> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return {}
    const { data, error } = await supabase
      .from('exercise_results')
      .select('score, details')
      .eq('user_id', user.id)
      .eq('exercise_id', FLIP_READING_EXERCISE_ID)
      .order('played_at', { ascending: false })
      .limit(500)
    if (error) {
      logger.warn('getFlipReadingBest: read failed', { code: error.code })
      return {}
    }
    const best: Record<string, number> = {}
    for (const row of data) {
      const book = (row.details as Record<string, unknown> | null)?.book
      if (typeof book === 'string') best[book] = Math.max(best[book] ?? 0, row.score)
    }
    return best
  } catch (error) {
    logger.warn('getFlipReadingBest: unexpected error', { error })
    return {}
  }
}
