import { describe, expect, it } from 'vitest'
import { qsrText } from './qsrText'
import { QSR_DEMO } from './qsrDemoBook'

const count = (text: string, word: string): number => text.toLowerCase().split(word.toLowerCase()).length - 1

describe.each(['hi', 'en'] as const)('the small book in the website demo (%s)', (lang) => {
  const { book, words, question } = QSR_DEMO[lang]
  const text = book.pages.map((p) => `${p.title} ${p.text} ${p.key}`).join(' ')

  it('the right words really do return again and again; the others are nowhere in the book', () => {
    for (const word of words.real) expect(count(text, word), word).toBeGreaterThanOrEqual(5)
    for (const word of words.decoy) expect(count(text, word), word).toBe(0)
  })

  it('the answer is on one page only, and the lit words are there', () => {
    expect(book.pages).toHaveLength(QSR_DEMO.hi.book.pages.length)
    expect(book.pages[question.page]?.text).toContain(question.mark)
    expect(count(text, question.mark)).toBe(1)
    expect(question.options[question.answer]).toBe(lang === 'hi' ? 'अगले, तीसरे और सातवें दिन' : 'The next, third and seventh day')
  })

  it('warns about fast-changing pages before it starts', () => {
    expect(qsrText(lang).demo.warn).toContain(lang === 'hi' ? 'मिर्गी' : 'epilepsy')
  })
})
