// Server-only: what the signed-in learner may open in Flip Reading.
import { createClient } from '@/lib/supabase/server'
import { hasQuantumSpeedReadingProAccess } from '@/lib/subscription/hasQuantumSpeedReadingProAccess'
import { flipBooksFor } from './books'
import type { FlipReadingContent } from './FlipReadingPlayer'
import { getFlipReadingBest } from './getFlipReadingBest'

export async function loadFlipReadingContent(): Promise<FlipReadingContent> {
  const supabase = await createClient()
  const [
    hasAccess,
    best,
    {
      data: { user },
    },
  ] = await Promise.all([hasQuantumSpeedReadingProAccess(), getFlipReadingBest(), supabase.auth.getUser()])
  return { ...flipBooksFor(hasAccess), hasAccess, best, learnerKey: (user?.id ?? 'guest').replace(/-/g, '').slice(0, 16) }
}
