// 30-Day Quantum Speed Reading Mastery Curriculum™ — the exercise
// catalog every day's plan draws from. Deliberately a flat, hand-verified
// list of every real, routable exercise in the app today (cross-checked
// directly against each hub registry / module sequence file, not
// guessed), grouped into the 4 categories the spec itself names: Brain
// Gym warm-ups, Right-Brain/Intuition tasks, Visualization exercises, and
// Core Reading Intelligence modules.
//
// A few real exercises are deliberately EXCLUDED, not overlooked:
// `schulte-grid-drill` (the original engine powering the 21-Day Journey)
// has no standalone route of its own today — linking to it would be a
// dead link, so this curriculum uses `schulte-grid-speed-drill` (the
// real, routable Brain Gym suite exercise) instead, which covers the
// same skill.
export type CurriculumExerciseCategory = 'brain-gym' | 'right-brain-intuition' | 'visualization' | 'reading-intelligence'

export const CURRICULUM_EXERCISE_CATEGORIES: readonly CurriculumExerciseCategory[] = [
  'brain-gym',
  'right-brain-intuition',
  'visualization',
  'reading-intelligence',
]

export const CURRICULUM_CATEGORY_LABELS: Record<CurriculumExerciseCategory, string> = {
  'brain-gym': 'Focus Warm-Up',
  'right-brain-intuition': 'Visual Focus & Memory',
  visualization: 'Visualization',
  'reading-intelligence': 'Reading',
}

export type CurriculumCatalogExercise = {
  id: string
  title: string
  href: string
  category: CurriculumExerciseCategory
}

// ---- Brain Gym → focus warm-ups (Visual Activation Suite + standalone
// Brain Gym configs). Phase 1 of the exercise rebuild (Oct 2026) removed the
// eye-movement, staring and afterimage drills from the programme (Cardinal
// Oculomotor Stretches, Figure-8 Gliding, Aura Edge Pulsing, Tratak
// Afterimage, Saccadic Eye Jump, Expanding Circle, the 2-Minute Circuit that
// bundled them, Theta Breathing, and the Eye Foundation module): eye-muscle
// training does not improve reading, and long no-blink staring is
// uncomfortable. Their routes still exist; they are just no longer scheduled.
const BRAIN_GYM_EXERCISES: readonly CurriculumCatalogExercise[] = [
  { id: 'schulte-grid-speed-drill', title: 'Number Hunt', href: '/labs/sharp-brain/brain-gym', category: 'brain-gym' },
  { id: 'cross-lateral-tap', title: 'Cross-Lateral Tap', href: '/labs/sharp-brain/cross-lateral-tap', category: 'brain-gym' },
  { id: 'rapid-visual-span-expander', title: 'Rapid Visual Span', href: '/labs/sharp-brain/visual-span', category: 'brain-gym' },
  { id: 'fast-pattern-blinking', title: 'Fast Pattern Blinking', href: '/labs/sharp-brain/fast-pattern-blinking', category: 'brain-gym' },
  { id: 'peripheral-flash-expander', title: 'Peripheral Flash', href: '/labs/sharp-brain/peripheral-glimpse', category: 'brain-gym' },
  {
    id: 'quantum-tachistoscope-multi-word-blast',
    title: 'Multi-Word Flash',
    href: '/labs/sharp-brain/multi-word-flash',
    category: 'brain-gym',
  },
  { id: 'blink-trigger-micro-recall', title: 'Blink Recall', href: '/labs/sharp-brain/blink-recall', category: 'brain-gym' },
  // 30 Dec 2026: one "quick glance" step that takes turns through the four flash warm-ups above.
  { id: 'quick-glance', title: 'Quick Glance', href: '/labs/sharp-brain/multi-word-flash', category: 'brain-gym' },
  // A one-minute settling practice on the page's nine points: attention and rest only, no claim about eyesight.
  { id: 'eye-focus', title: 'Eye & Focus', href: '/labs/sharp-brain/eye-focus', category: 'brain-gym' },
]

// ---- Right-Brain / Intuition (Right Brain Hub + Intuition Hub) ----
const RIGHT_BRAIN_INTUITION_EXERCISES: readonly CurriculumCatalogExercise[] = [
  { id: 'photographic-memory', title: 'Deep Visualisation Recall', href: '/labs/sharp-brain/visual-memory', category: 'right-brain-intuition' },
  {
    id: 'pictorial-essence-sprint',
    title: 'Picture Memory Sprint',
    href: '/labs/sharp-brain/pictorial-essence-sprint',
    category: 'right-brain-intuition',
  },
  {
    id: 'hemispheric-color-sync',
    title: 'Color-Word Sync Grid',
    href: '/labs/sharp-brain/color-word-sync',
    category: 'right-brain-intuition',
  },
  { id: 'dot-memory-grid', title: 'Dot Memory Grid', href: '/labs/sharp-brain/dot-memory-grid', category: 'right-brain-intuition' },
  { id: 'number-flash-grid', title: 'Number Flash Grid', href: '/labs/sharp-brain/number-flash-grid', category: 'right-brain-intuition' },
  { id: 'word-flash-grid', title: 'Word Flash Grid', href: '/labs/sharp-brain/word-flash-grid', category: 'right-brain-intuition' },
  { id: 'image-flash-grid', title: 'Image Flash Grid', href: '/labs/sharp-brain/image-flash-grid', category: 'right-brain-intuition' },
  // Memory Studio methods (Release 2) — the memory step of Days 2–10.
  { id: 'story-method', title: 'Story method', href: '/labs/sharp-brain/story-method', category: 'right-brain-intuition' },
  { id: 'peg-method', title: 'Peg method', href: '/labs/sharp-brain/peg-method', category: 'right-brain-intuition' },
  // Memory Studio Group A (13 Oct 2026) — the memory step of Days 11–30.
  { id: 'memory-palace', title: 'Memory Palace', href: '/labs/sharp-brain/memory-palace', category: 'right-brain-intuition' },
  { id: 'names-and-faces', title: 'Names and faces', href: '/labs/sharp-brain/names-and-faces', category: 'right-brain-intuition' },
  { id: 'number-pictures', title: 'Number pictures', href: '/labs/sharp-brain/number-pictures', category: 'right-brain-intuition' },
  { id: 'keyword-method', title: 'Keyword method', href: '/labs/sharp-brain/keyword-method', category: 'right-brain-intuition' },
  { id: 'my-palaces', title: 'My memory palaces', href: '/labs/sharp-brain/my-palaces', category: 'right-brain-intuition' },
  { id: 'chapter-book', title: 'Chapter & Book', href: '/labs/sharp-brain/chapter-book', category: 'right-brain-intuition' },
  { id: 'acronyms', title: 'Acronyms', href: '/labs/sharp-brain/acronyms', category: 'right-brain-intuition' },
]

// ---- Visualization (Visualization Hub) ----
const VISUALIZATION_EXERCISES: readonly CurriculumCatalogExercise[] = [
  {
    id: 'quantum-mental-rotation',
    title: 'Mental Object Rotation',
    href: '/labs/sharp-brain/mental-rotation',
    category: 'visualization',
  },
  {
    id: 'color-scene-transformation',
    title: 'Colour Scene Imagination',
    href: '/labs/sharp-brain/color-scene-transformation',
    category: 'visualization',
  },
  // Real guided breathing; replaced the "Calm Breath Balance" game (fluid-energy-balancer).
  { id: 'calm-breathing', title: 'Calm Breathing', href: '/labs/sharp-brain/calm-breathing', category: 'visualization' },
]

// ---- Core Reading Intelligence (Reading Hub + orphaned standalone) ----
const READING_HUB_EXERCISES: readonly CurriculumCatalogExercise[] = [
  // Daily Speed Read (founder, 23 Nov 2026): RSVP + 3 recall questions, a step of every day 1–30.
  { id: 'daily-rsvp', title: 'Daily Speed Read', href: '/labs/sharp-brain/daily-rsvp', category: 'reading-intelligence' },
  // The whole-book flip: our books, or the learner's own (30 Dec 2026).
  { id: 'flip-reading', title: 'Flip Reading', href: '/labs/flip-reading', category: 'reading-intelligence' },
  // One guided reading exercise with four levels, in place of eight separate phrase / sentence / paragraph drills.
  { id: 'smart-reader', title: 'Smart Reading', href: '/labs/sharp-brain/smart-reader', category: 'reading-intelligence' },
  {
    id: 'dynamic-chunk-sliding',
    title: 'Dynamic Chunk Sliding',
    href: '/labs/sharp-brain/dynamic-chunk-sliding',
    category: 'reading-intelligence',
  },
  {
    id: 'vertical-chunk-sliding',
    title: 'Vertical Chunk Sliding',
    href: '/labs/sharp-brain/vertical-chunk-sliding',
    category: 'reading-intelligence',
  },
  {
    id: 'flash-recall-sprint',
    title: 'Flash Recall',
    href: '/labs/sharp-brain/flash-recall-sprint',
    category: 'reading-intelligence',
  },
  {
    id: 'vertical-flash-recall',
    title: 'Vertical Flash Recall',
    href: '/labs/sharp-brain/vertical-flash-recall',
    category: 'reading-intelligence',
  },
  {
    id: 'vertical-word-reading',
    title: 'Vertical Word Reading',
    href: '/labs/sharp-brain/vertical-word-reading',
    category: 'reading-intelligence',
  },
  { id: 'phrase-reading-mode', title: 'Phrase Reading', href: '/labs/sharp-brain/phrase-reading-mode', category: 'reading-intelligence' },
  {
    id: 'sentence-reading-mode',
    title: 'Sentence Reading',
    href: '/labs/sharp-brain/sentence-reading-mode',
    category: 'reading-intelligence',
  },
  {
    id: 'paragraph-reading-mode',
    title: 'Paragraph Reading',
    href: '/labs/sharp-brain/paragraph-reading-mode',
    category: 'reading-intelligence',
  },
  {
    id: 'guided-paragraph-reading-mode',
    title: 'Guided Paragraph Reading',
    href: '/labs/sharp-brain/guided-paragraph-reading-mode',
    category: 'reading-intelligence',
  },
  {
    id: 'subvocalization-destroyer',
    title: 'Inner Voice Control',
    href: '/labs/sharp-brain/subvocalization-destroyer',
    category: 'reading-intelligence',
  },
  {
    id: 'photographic-reading',
    title: 'Visual Memory Reading',
    href: '/labs/sharp-brain/visual-reading',
    category: 'reading-intelligence',
  },
  {
    id: 'dual-stream-split-reader',
    title: 'Dual-Stream Split Reader',
    href: '/labs/sharp-brain/dual-stream-split-reader',
    category: 'reading-intelligence',
  },
]

// Reading Expansion Module™ — real, server-enforced sequential order:
// phrase-reading → multi-line-reading → sentence-reading →
// paragraph-reading (see readingExpansionModule.ts). Listed in that exact
// order so a learner following the plan meets them in prerequisite order.
const READING_EXPANSION_EXERCISES: readonly CurriculumCatalogExercise[] = [
  { id: 'phrase-reading', title: 'Phrase Reading (Idea Recognition)', href: '/labs/sharp-brain/phrase-reading', category: 'reading-intelligence' },
  { id: 'multi-line-reading', title: 'Multi-Line Reading', href: '/labs/sharp-brain/multi-line-reading', category: 'reading-intelligence' },
  { id: 'sentence-reading', title: 'Sentence Reading (Idea Recognition)', href: '/labs/sharp-brain/sentence-reading', category: 'reading-intelligence' },
  {
    id: 'paragraph-reading',
    title: 'Paragraph Reading (Meaning Block Recognition)',
    href: '/labs/sharp-brain/paragraph-reading',
    category: 'reading-intelligence',
  },
]

// Flash Intelligence Pack™ — real, server-enforced sequential order:
// word-flash → number-flash → symbol-flash → mixed-flash →
// peripheral-flash (see flashIntelligenceModule.ts). Same ordering
// discipline as above.
const FLASH_INTELLIGENCE_EXERCISES: readonly CurriculumCatalogExercise[] = [
  { id: 'word-flash', title: 'Word Flash Reading', href: '/labs/sharp-brain/word-flash', category: 'reading-intelligence' },
  { id: 'number-flash', title: 'Number Flash', href: '/labs/sharp-brain/number-flash', category: 'reading-intelligence' },
  { id: 'symbol-flash', title: 'Symbol Flash', href: '/labs/sharp-brain/symbol-flash', category: 'reading-intelligence' },
  { id: 'mixed-flash', title: 'Mixed Flash', href: '/labs/sharp-brain/mixed-flash', category: 'reading-intelligence' },
  { id: 'peripheral-flash', title: 'Peripheral Flash', href: '/labs/sharp-brain/peripheral-flash', category: 'reading-intelligence' },
]

const PROGRESSIVE_CHUNK_READING: CurriculumCatalogExercise = {
  id: 'progressive-chunk-reading',
  title: 'Progressive Chunk Reading',
  href: '/labs/sharp-brain/progressive-chunk-reading',
  category: 'reading-intelligence',
}

export const CURRICULUM_EXERCISE_CATALOG: readonly CurriculumCatalogExercise[] = [
  ...BRAIN_GYM_EXERCISES,
  ...RIGHT_BRAIN_INTUITION_EXERCISES,
  ...VISUALIZATION_EXERCISES,
  ...READING_HUB_EXERCISES,
  ...READING_EXPANSION_EXERCISES,
  ...FLASH_INTELLIGENCE_EXERCISES,
  PROGRESSIVE_CHUNK_READING,
]

export const TOTAL_CURRICULUM_CATALOG_EXERCISES = CURRICULUM_EXERCISE_CATALOG.length

export function getCurriculumExerciseById(id: string): CurriculumCatalogExercise | undefined {
  return CURRICULUM_EXERCISE_CATALOG.find((exercise) => exercise.id === id)
}

// ---- Phase-scoped pools (own module, re-exported for curriculumDatabase.ts) ----
// Exported individually (rather than just the flat catalog above) since
// buildCurriculumDayPlan needs each phase's own curated, gating-safe
// subset — see curriculumDatabase.ts's own doc comment for the full
// rationale on why phases 1-3 deliberately exclude every sequentially-
// gated module exercise, leaving Phase 4 as the guaranteed completion
// pass across the whole catalog.
export const BRAIN_GYM_FREE_POOL = BRAIN_GYM_EXERCISES
export const RIGHT_BRAIN_INTUITION_POOL = RIGHT_BRAIN_INTUITION_EXERCISES
export const VISUALIZATION_POOL = VISUALIZATION_EXERCISES
export const READING_HUB_POOL = READING_HUB_EXERCISES
export const READING_EXPANSION_POOL = READING_EXPANSION_EXERCISES
export const FLASH_INTELLIGENCE_POOL = FLASH_INTELLIGENCE_EXERCISES
export const READING_ORPHAN_POOL: readonly CurriculumCatalogExercise[] = [PROGRESSIVE_CHUNK_READING]
