// 30-Day Quantum Speed Reading Mastery Curriculum™ — the day-by-day
// roadmap. Each day's 4 exercises (5 on Day 30) are listed explicitly in
// DAY_EXERCISE_IDS below, so the plan is easy to read and review. The
// sequentially-gated modules (Reading Expansion, Flash Intelligence,
// Progressive Chunk Reading) still appear on days 22–30 in their own real
// prerequisite order. Day THEMES are hand-written narrative framing only.
//
// Exercise rebuild, Phase 1 (Oct 2026): eye-movement / staring / afterimage
// drills, the Zener and Hidden Target guessing games and the old "Calm Breath
// Balance" game were taken out of the plan and replaced (see the catalog).
// Day completion is stored per DAY, never per exercise, so changing a day's
// exercises never changes anyone's completed days, unlocks, streak,
// checkpoints or certificate.
import { FLIP_DAYS, flipBookTitle } from '@/features/flip-reading/flipDays'
import { getCurriculumExerciseById, TOTAL_CURRICULUM_CATALOG_EXERCISES, type CurriculumCatalogExercise } from './curriculumExerciseCatalog'

export const TOTAL_CURRICULUM_DAYS = 30

export type CurriculumPhaseId = 1 | 2 | 3 | 4

export type CurriculumPhase = {
  id: CurriculumPhaseId
  title: string
  dayRange: readonly [number, number]
  description: string
}

export const CURRICULUM_PHASES: readonly CurriculumPhase[] = [
  {
    id: 1,
    title: 'Eyes: the first flips',
    dayRange: [1, 7],
    description: 'A fair reading test on Day 1, then your first books to flip, with the Story and Peg methods.',
  },
  {
    id: 2,
    title: 'Memory: names and numbers',
    dayRange: [8, 14],
    description: 'Names & faces and Number pictures, and from Day 11 the whole book in one flip.',
  },
  {
    id: 3,
    title: 'Palace: Memory Palace & Keyword',
    dayRange: [15, 21],
    description: 'Build your own memory palaces, learn the Keyword method and flip harder books.',
  },
  {
    id: 4,
    title: 'My book + Day 30 test',
    dayRange: [22, 30],
    description: 'Use the methods on your own book, then take the Day 30 test to see how far you have come.',
  },
] as const

export function getPhaseForDay(day: number): CurriculumPhaseId {
  const phase = CURRICULUM_PHASES.find(({ dayRange }) => day >= dayRange[0] && day <= dayRange[1])
  if (phase === undefined) {
    throw new RangeError(`Day ${day} is outside the 30-day curriculum (1-${TOTAL_CURRICULUM_DAYS}).`)
  }
  return phase.id
}

export function getCurriculumPhase(phaseId: CurriculumPhaseId): CurriculumPhase {
  const phase = CURRICULUM_PHASES.find((candidate) => candidate.id === phaseId)
  if (phase === undefined) {
    throw new RangeError(`Unknown curriculum phase id: ${phaseId}`)
  }
  return phase
}

// Phase-Complete Celebration Screens™ — the phase whose LAST day this is
// (Day 7 -> Phase 1, Day 14 -> Phase 2, Day 21 -> Phase 3), or null on any
// other day. Deliberately excludes Phase 4 (Day 30): there's no Phase 5
// to transition into — Day 30 is the whole curriculum's own finale, a
// separate concern from this mid-journey phase-transition moment.
export function getPhaseJustCompleted(day: number): CurriculumPhaseId | null {
  const phase = CURRICULUM_PHASES.find((candidate) => candidate.id !== 4 && candidate.dayRange[1] === day)
  return phase?.id ?? null
}

export type CurriculumDayTheme = {
  day: number
  title: string
  focus: string
}

// English narrative only; the words learners see come from the translated
// catalog (lib/app-i18n/curriculumText.ts), built from the same facts.
const BOOK_THEME = (day: number): Omit<CurriculumDayTheme, 'day'> => {
  const flip = FLIP_DAYS[day]
  if (flip === undefined) return { title: 'Speed Day', focus: 'Read a short passage quickly, answer from memory, then read with a guide.' }
  if (flip.book === 'own') return { title: 'Your Own Book', focus: 'Flip your own pages, find the answers and keep the main ideas.' }
  return { title: `Flip a Book: ${flipBookTitle(flip.book, 'en')}`, focus: 'Flip the whole book, catch the words that return, then find the answers.' }
}
const TEST_THEMES: Readonly<Record<number, Omit<CurriculumDayTheme, 'day'>>> = {
  1: { title: 'Baseline: Where You Start', focus: 'A fair reading test and a memory check show where you begin.' },
  7: { title: 'Week 1 Test', focus: 'Read, answer, and see how far the first week has taken you.' },
  14: { title: 'Week 2 Test', focus: 'Read, answer, and see how far two weeks have taken you.' },
  21: { title: 'Week 3 Test', focus: 'Read, answer, and see how far three weeks have taken you.' },
  30: { title: 'Final Certification', focus: 'The same test as Day 1, so you can see before and now side by side.' },
}
export const CURRICULUM_DAY_THEMES: readonly CurriculumDayTheme[] = Array.from({ length: TOTAL_CURRICULUM_DAYS }, (_, index) => {
  const day = index + 1
  return { day, ...(TEST_THEMES[day] ?? BOOK_THEME(day)) }
})

export function getCurriculumDayTheme(day: number): CurriculumDayTheme {
  const theme = CURRICULUM_DAY_THEMES.find((candidate) => candidate.day === day)
  if (theme === undefined) {
    throw new RangeError(`Day ${day} is outside the 30-day curriculum (1-${TOTAL_CURRICULUM_DAYS}).`)
  }
  return theme
}

// Real WPM/comprehension mini-assessment days — Day 1 is the mandatory
// baseline, the rest are periodic re-measurements at each phase boundary
// plus the final day.
export const CHECKPOINT_DAYS: readonly number[] = [1, 7, 14, 21, 30]

export function isCheckpointDay(day: number): boolean {
  return CHECKPOINT_DAYS.includes(day)
}

export type CurriculumDayExercises = {
  brainGym: readonly CurriculumCatalogExercise[]
  rightBrainIntuition: readonly CurriculumCatalogExercise[]
  visualization: readonly CurriculumCatalogExercise[]
  readingIntelligence: readonly CurriculumCatalogExercise[]
}

export type CurriculumDayPlan = {
  day: number
  phase: CurriculumPhaseId
  theme: CurriculumDayTheme
  exercises: CurriculumDayExercises
  isCheckpoint: boolean
  requiresBaseline: boolean
}

type DaySlots = readonly [brainGym: string, rightBrainIntuition: string, visualization: string, readingIntelligence: readonly string[]]

// One row per day: focus (or '') · memory (or '') · calm (or '') · main practice.
// The plan of 30 Dec 2026 (founder): 2–4 short steps a day instead of the same
// five every day. Twenty days are Flip Reading (a book of ours, or the
// learner's own: see flipDays.ts), ten are the Daily Speed Read. Focus and
// eye practice come two or three times a week. The five test days (1, 7, 14,
// 21, 30) stay as they were. On own-chapter days Chapter & Book comes after
// the flip, so the ideas made from the learner's PDF are ready for it.
export const DAY_EXERCISE_IDS: Readonly<Record<number, DaySlots>> = {
  1: ['schulte-grid-speed-drill', 'story-method', '', ['daily-rsvp']],
  2: ['', 'story-method', '', ['flip-reading']],
  3: ['eye-focus', 'story-method', '', ['flip-reading']],
  4: ['', 'peg-method', '', ['daily-rsvp', 'smart-reader']],
  5: ['quick-glance', 'peg-method', '', ['flip-reading']],
  6: ['', 'peg-method', '', ['flip-reading']],
  7: ['', 'acronyms', 'calm-breathing', ['daily-rsvp']],
  8: ['eye-focus', 'names-and-faces', '', ['flip-reading']],
  9: ['', 'names-and-faces', '', ['flip-reading']],
  10: ['', 'names-and-faces', '', ['daily-rsvp', 'smart-reader']],
  11: ['schulte-grid-speed-drill', 'number-pictures', '', ['flip-reading']],
  12: ['', 'number-pictures', '', ['flip-reading']],
  13: ['quick-glance', 'number-pictures', '', ['flip-reading']],
  14: ['', 'memory-palace', 'calm-breathing', ['daily-rsvp']],
  15: ['eye-focus', 'memory-palace', '', ['flip-reading']],
  16: ['', 'my-palaces', '', ['flip-reading']],
  17: ['', 'my-palaces', '', ['daily-rsvp', 'smart-reader']],
  18: ['schulte-grid-speed-drill', 'keyword-method', '', ['flip-reading']],
  19: ['', 'keyword-method', '', ['flip-reading']],
  20: ['quick-glance', 'keyword-method', '', ['flip-reading']],
  21: ['', 'number-pictures', 'calm-breathing', ['daily-rsvp']],
  22: ['eye-focus', '', '', ['flip-reading', 'chapter-book']],
  23: ['', 'names-and-faces', '', ['flip-reading']],
  24: ['', 'my-palaces', '', ['daily-rsvp', 'smart-reader']],
  25: ['quick-glance', '', '', ['flip-reading', 'chapter-book']],
  26: ['', 'keyword-method', '', ['flip-reading']],
  27: ['', 'number-pictures', '', ['daily-rsvp', 'smart-reader']],
  28: ['schulte-grid-speed-drill', '', '', ['flip-reading', 'chapter-book']],
  29: ['', 'story-method', '', ['flip-reading']],
  30: ['', 'acronyms', 'calm-breathing', ['daily-rsvp']],
}

/**
 * The plan before 30 Dec 2026. Kept only so that a learner who was part-way
 * through a day when the plan changed keeps the steps already finished.
 */
export const LEGACY_DAY_EXERCISE_IDS: Readonly<Record<number, DaySlots>> = {
  1: ['calm-breathing', 'photographic-memory', 'quantum-mental-rotation', ['daily-rsvp', 'dynamic-chunk-sliding']],
  2: ['schulte-grid-speed-drill', 'story-method', 'color-scene-transformation', ['daily-rsvp', 'vertical-chunk-sliding']],
  3: ['cross-lateral-tap', 'story-method', 'memory-palace', ['daily-rsvp', 'flash-recall-sprint']],
  4: ['peripheral-flash-expander', 'story-method', 'calm-breathing', ['daily-rsvp', 'vertical-flash-recall']],
  5: ['quantum-tachistoscope-multi-word-blast', 'story-method', 'quantum-mental-rotation', ['daily-rsvp', 'vertical-word-reading']],
  6: ['fast-pattern-blinking', 'story-method', 'color-scene-transformation', ['daily-rsvp', 'phrase-reading-mode']],
  7: ['blink-trigger-micro-recall', 'peg-method', 'memory-palace', ['daily-rsvp', 'sentence-reading-mode']],
  8: ['rapid-visual-span-expander', 'peg-method', 'calm-breathing', ['daily-rsvp', 'paragraph-reading-mode']],
  9: ['schulte-grid-speed-drill', 'peg-method', 'quantum-mental-rotation', ['daily-rsvp', 'guided-paragraph-reading-mode']],
  10: ['rapid-visual-span-expander', 'peg-method', 'color-scene-transformation', ['daily-rsvp', 'subvocalization-destroyer']],
  11: ['blink-trigger-micro-recall', 'names-and-faces', 'memory-palace', ['daily-rsvp', 'photographic-reading']],
  12: ['cross-lateral-tap', 'names-and-faces', 'calm-breathing', ['daily-rsvp', 'dual-stream-split-reader']],
  13: ['fast-pattern-blinking', 'number-pictures', 'quantum-mental-rotation', ['daily-rsvp', 'dynamic-chunk-sliding']],
  14: ['schulte-grid-speed-drill', 'number-pictures', 'color-scene-transformation', ['daily-rsvp', 'vertical-chunk-sliding']],
  15: ['rapid-visual-span-expander', 'keyword-method', 'memory-palace', ['daily-rsvp', 'flash-recall-sprint']],
  16: ['cross-lateral-tap', 'keyword-method', 'calm-breathing', ['daily-rsvp', 'vertical-flash-recall']],
  17: ['fast-pattern-blinking', 'my-palaces', 'quantum-mental-rotation', ['daily-rsvp', 'vertical-word-reading']],
  18: ['blink-trigger-micro-recall', 'my-palaces', 'color-scene-transformation', ['daily-rsvp', 'phrase-reading-mode']],
  19: ['peripheral-flash-expander', 'number-pictures', 'memory-palace', ['daily-rsvp', 'sentence-reading-mode']],
  20: ['quantum-tachistoscope-multi-word-blast', 'chapter-book', 'calm-breathing', ['daily-rsvp', 'paragraph-reading-mode']],
  21: ['schulte-grid-speed-drill', 'acronyms', 'quantum-mental-rotation', ['daily-rsvp', 'guided-paragraph-reading-mode']],
  22: ['cross-lateral-tap', 'chapter-book', 'color-scene-transformation', ['daily-rsvp', 'phrase-reading']],
  23: ['rapid-visual-span-expander', 'names-and-faces', 'memory-palace', ['daily-rsvp', 'multi-line-reading']],
  24: ['fast-pattern-blinking', 'number-pictures', 'calm-breathing', ['daily-rsvp', 'sentence-reading']],
  25: ['schulte-grid-speed-drill', 'keyword-method', 'quantum-mental-rotation', ['daily-rsvp', 'paragraph-reading']],
  26: ['blink-trigger-micro-recall', 'my-palaces', 'color-scene-transformation', ['daily-rsvp', 'word-flash']],
  27: ['cross-lateral-tap', 'chapter-book', 'memory-palace', ['daily-rsvp', 'number-flash']],
  28: ['rapid-visual-span-expander', 'chapter-book', 'calm-breathing', ['daily-rsvp', 'symbol-flash']],
  29: ['fast-pattern-blinking', 'names-and-faces', 'quantum-mental-rotation', ['daily-rsvp', 'mixed-flash']],
  30: ['schulte-grid-speed-drill', 'acronyms', 'color-scene-transformation', ['daily-rsvp', 'peripheral-flash', 'progressive-chunk-reading']],
}

/**
 * The memory step each of Days 11–30 had before Group A. A learner who had
 * already finished it that day keeps it as done (the new step counts as done
 * too), so nobody part-way through a day is asked for an extra step.
 */
export const PREVIOUS_MEMORY_STEP: Readonly<Record<number, string>> = {
  11: 'photographic-memory',
  12: 'pictorial-essence-sprint',
  13: 'hemispheric-color-sync',
  14: 'word-flash-grid',
  15: 'dot-memory-grid',
  16: 'number-flash-grid',
  17: 'word-flash-grid',
  18: 'image-flash-grid',
  19: 'hemispheric-color-sync',
  20: 'dot-memory-grid',
  21: 'photographic-memory',
  22: 'pictorial-essence-sprint',
  23: 'hemispheric-color-sync',
  24: 'word-flash-grid',
  25: 'dot-memory-grid',
  26: 'number-flash-grid',
  27: 'word-flash-grid',
  28: 'image-flash-grid',
  29: 'pictorial-essence-sprint',
  30: 'dot-memory-grid',
}

/** The day's finished steps, with a step finished under an earlier plan counted as the matching step of today's. */
export function doneStepIds(day: number, done: readonly string[]): Set<string> {
  const finished = new Set(done)
  const now = DAY_EXERCISE_IDS[day]
  const before = LEGACY_DAY_EXERCISE_IDS[day]
  if (now === undefined || before === undefined) return finished
  const previousMemory = PREVIOUS_MEMORY_STEP[day]
  const carry = (wasDone: boolean, id: string | undefined): void => {
    if (wasDone && id !== undefined && id !== '') finished.add(id)
  }
  carry(finished.has(before[0]), now[0])
  carry(finished.has(before[1]) || (previousMemory !== undefined && finished.has(previousMemory)), now[1])
  carry(finished.has(before[2]), now[2])
  before[3].forEach((id, index) => carry(finished.has(id), now[3][index]))
  return finished
}

function exercise(id: string): CurriculumCatalogExercise {
  const found = getCurriculumExerciseById(id)
  if (found === undefined) throw new Error(`Curriculum plan references unknown exercise: ${id}`)
  return found
}

/** An empty slot means the day has no step of that kind. */
const slot = (id: string): CurriculumCatalogExercise[] => (id === '' ? [] : [exercise(id)])

export function buildCurriculumDayPlan(day: number): CurriculumDayPlan {
  if (!Number.isInteger(day) || day < 1 || day > TOTAL_CURRICULUM_DAYS) {
    throw new RangeError(`Day ${day} is outside the 30-day curriculum (1-${TOTAL_CURRICULUM_DAYS}).`)
  }
  const [brainGym, rightBrainIntuition, visualization, reading] = DAY_EXERCISE_IDS[day]!
  return {
    day,
    phase: getPhaseForDay(day),
    theme: getCurriculumDayTheme(day),
    exercises: {
      brainGym: slot(brainGym),
      rightBrainIntuition: slot(rightBrainIntuition),
      visualization: slot(visualization),
      readingIntelligence: reading.map(exercise),
    },
    isCheckpoint: isCheckpointDay(day),
    requiresBaseline: day === 1,
  }
}

export function buildFullCurriculum(): readonly CurriculumDayPlan[] {
  return Array.from({ length: TOTAL_CURRICULUM_DAYS }, (_, index) => buildCurriculumDayPlan(index + 1))
}

export { TOTAL_CURRICULUM_CATALOG_EXERCISES }
