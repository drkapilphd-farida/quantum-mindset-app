'use server'

import { loadFlipReadingContent } from './content'
import type { FlipReadingContent } from './FlipReadingPlayer'

/** The books for a Flip Reading step inside the 30-day plan or a chapter. */
export async function getFlipReadingContent(): Promise<FlipReadingContent> {
  return loadFlipReadingContent()
}
