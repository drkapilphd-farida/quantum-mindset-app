import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { FLIP_BOOKS, FREE_BOOK_IDS, flipBooksFor } from './books'
import { toExerciseResult } from './resultMessage'

const dir = join(process.cwd(), 'public/flip-reading')
const player = readFileSync(join(dir, 'index.html'), 'utf8')

describe('Flip Reading books', () => {
  it('every question has four different answers and its line is in the text', () => {
    for (const book of FLIP_BOOKS) {
      for (const text of [book.hi, book.en]) {
        expect(text.q, book.id).toHaveLength(12)
        for (const [question, answer, wrong, pattern] of text.q) {
          expect(new Set([answer, ...wrong]).size, question).toBe(4)
          expect(new RegExp(pattern).test(text.x.replace(/\s+/g, ' ')), question).toBe(true)
        }
      }
    }
  })

  it('sends only titles of members’ books to a learner without access', () => {
    const { books, locked } = flipBooksFor(false)
    expect(books.map((book) => book.id).sort()).toEqual([...FREE_BOOK_IDS].sort())
    expect(locked).toHaveLength(FLIP_BOOKS.length - FREE_BOOK_IDS.length)
    expect(JSON.stringify(locked)).not.toContain('"x"')
    expect(flipBooksFor(true).locked).toHaveLength(0)
  })

  it('the public player file does not contain the text of a members’ book', () => {
    for (const book of flipBooksFor(false).locked) {
      const full = FLIP_BOOKS.find((item) => item.id === book.id)
      expect(player, book.id).not.toContain(full?.en.x.slice(0, 40))
    }
  })
})

describe('Flip Reading player', () => {
  it('loads everything from this site and warns about fast-moving pages', () => {
    for (const file of ['pdfjs/pdf.min.js', 'pdfjs/pdf.worker.min.js', 'fonts/mukta-devanagari-400-normal.woff2']) expect(existsSync(join(dir, file)), file).toBe(true)
    expect(player).not.toMatch(/cdnjs|googleapis|jsdelivr/)
    expect(player).toContain('मिर्गी')
  })

  it('turns a finished session into a saved result, and drops anything malformed', () => {
    const ok = { source: 'flip-reading', type: 'result', book: 'moon', score: 83, mode: 'advance', wpm: 0, lang: 'hi', ms: 60_000 }
    expect(toExerciseResult(ok)).toMatchObject({ exerciseId: 'flip-reading', score: 83, extra: { book: 'moon', mode: 'advance' } })
    expect(toExerciseResult({ ...ok, score: Number.NaN })).toBeNull()
    expect(toExerciseResult({ ...ok, book: 'My private file.pdf' })).toBeNull()
  })
})
