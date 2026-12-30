import { describe, expect, it } from 'vitest'
import { qsr } from './qsrPage'
import { QSR_DEMO_BOOK, QSR_DEMO_QUESTION, QSR_DEMO_WORDS } from './qsrDemoBook'

const text = QSR_DEMO_BOOK.pages.map((p) => `${p.title} ${p.text} ${p.key}`).join(' ')

describe('the small book in the website demo', () => {
  it('the right words really do return again and again; the others are nowhere in the book', () => {
    for (const word of QSR_DEMO_WORDS.real) expect(text.split(word).length - 1, word).toBeGreaterThanOrEqual(5)
    for (const word of QSR_DEMO_WORDS.decoy) expect(text, word).not.toContain(word)
  })

  it('the answer is on one page only, and the lit words are there', () => {
    expect(QSR_DEMO_BOOK.pages[QSR_DEMO_QUESTION.page]?.text).toContain(QSR_DEMO_QUESTION.mark)
    expect(text.split(QSR_DEMO_QUESTION.mark)).toHaveLength(2)
    expect(QSR_DEMO_QUESTION.options[QSR_DEMO_QUESTION.answer]).toBe('अगले, तीसरे और सातवें दिन')
  })

  it('warns about fast-changing pages before it starts', () => {
    expect(qsr.demo.warn).toContain('मिर्गी')
  })
})
