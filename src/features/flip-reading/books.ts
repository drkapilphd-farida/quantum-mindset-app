import booksJson from '@/content/flip-reading/books.json'

// Flip Reading (the whole-book flip method). The player is one plain page in
// public/flip-reading; the books live here so that members' books are sent
// only to learners who have access.

export const FLIP_READING_EXERCISE_ID = 'flip-reading'

/** Open to every signed-in learner. The picture book ("bee") is inside the player itself and is also open. */
export const FREE_BOOK_IDS: readonly string[] = ['hare', 'water']

/** [question, answer, three wrong answers, pattern that finds the answer's line in the text] */
export type FlipQuestion = [string, string, string[], string]
export type FlipBookText = { t: string; x: string; g: string[]; o: string[]; q: FlipQuestion[] }
export type FlipBook = { id: string; lv: number; ic: string; hi: FlipBookText; en: FlipBookText }
export type LockedFlipBook = { id: string; lv: number; ic: string; hi: { t: string }; en: { t: string } }

export const FLIP_BOOKS = booksJson as unknown as readonly FlipBook[]

/** Full text for books the learner may open; only the title for the others. */
export function flipBooksFor(hasAccess: boolean): { books: FlipBook[]; locked: LockedFlipBook[] } {
  const isOpen = (book: FlipBook): boolean => hasAccess || FREE_BOOK_IDS.includes(book.id)
  return {
    books: FLIP_BOOKS.filter(isOpen),
    locked: FLIP_BOOKS.filter((book) => !isOpen(book)).map(({ id, lv, ic, hi, en }) => ({ id, lv, ic, hi: { t: hi.t }, en: { t: en.t } })),
  }
}
