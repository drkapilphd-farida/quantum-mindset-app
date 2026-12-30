// Which book each Flip Reading day of the 30-day plan uses, easy to hard.
// 'own' = the learner's own pages (with one of our books offered to a learner
// who has none at hand, so nobody is stuck). Light data only: the books' text
// is in books.ts and is sent by the server.

export type FlipMode = 'starter' | 'advance'
export type FlipDay = { book: string; mode: FlipMode; /** Offered on own-book days to a learner without a file. */ fallback?: string }

export const FLIP_DAYS: Readonly<Record<number, FlipDay>> = {
  2: { book: 'bee', mode: 'starter' },
  3: { book: 'hare', mode: 'starter' },
  5: { book: 'body', mode: 'starter' },
  6: { book: 'own', mode: 'starter', fallback: 'hare' },
  8: { book: 'water', mode: 'starter' },
  9: { book: 'moon', mode: 'starter' },
  11: { book: 'river', mode: 'advance' },
  12: { book: 'ashoka', mode: 'advance' },
  13: { book: 'own', mode: 'advance', fallback: 'body' },
  15: { book: 'brain', mode: 'advance' },
  16: { book: 'money', mode: 'advance' },
  18: { book: 'const', mode: 'advance' },
  19: { book: 'own', mode: 'advance', fallback: 'water' },
  20: { book: 'moon', mode: 'advance' },
  22: { book: 'own', mode: 'advance', fallback: 'brain' },
  23: { book: 'econ', mode: 'advance' },
  25: { book: 'own', mode: 'advance', fallback: 'money' },
  26: { book: 'psych', mode: 'advance' },
  28: { book: 'own', mode: 'advance', fallback: 'const' },
  29: { book: 'own', mode: 'advance', fallback: 'econ' },
}

const TITLES: Readonly<Record<string, { en: string; hi: string }>> = {
  bee: { en: 'The World of Bees', hi: 'मधुमक्खी की दुनिया' },
  hare: { en: 'The Lion and the Clever Hare', hi: 'शेर और चतुर खरगोश' },
  body: { en: 'Our Body', hi: 'हमारा शरीर' },
  water: { en: 'The Journey of Water', hi: 'पानी का सफ़र' },
  moon: { en: 'Journey to the Moon', hi: 'चाँद तक का सफ़र' },
  river: { en: 'The Rivers of India', hi: 'भारत की नदियाँ' },
  ashoka: { en: 'Emperor Ashoka', hi: 'सम्राट अशोक' },
  brain: { en: 'Brain and Memory', hi: 'दिमाग और याददाश्त' },
  money: { en: 'Making Sense of Money', hi: 'पैसे की समझ' },
  const: { en: 'Our Constitution', hi: 'हमारा संविधान' },
  econ: { en: 'Economics: Demand and Supply', hi: 'अर्थशास्त्र: माँग और पूर्ति' },
  psych: { en: 'Psychology: How We Learn', hi: 'मनोविज्ञान: हम कैसे सीखते हैं' },
}

export function flipBookTitle(book: string, lang: 'en' | 'hi'): string {
  return TITLES[book]?.[lang] ?? ''
}

/** What a plan day is mainly about — its colour, icon and words come from this. */
export type DayKind = 'flip' | 'own' | 'speed' | 'test'

const TEST_DAYS: ReadonlySet<number> = new Set([1, 7, 14, 21, 30])

export function dayKind(day: number): DayKind {
  if (TEST_DAYS.has(day)) return 'test'
  const flip = FLIP_DAYS[day]
  if (flip === undefined) return 'speed'
  return flip.book === 'own' ? 'own' : 'flip'
}
