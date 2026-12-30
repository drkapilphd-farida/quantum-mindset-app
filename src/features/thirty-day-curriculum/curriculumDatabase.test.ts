import { describe, expect, it } from 'vitest'
import { FLIP_DAYS } from '@/features/flip-reading/flipDays'
import {
  CHECKPOINT_DAYS,
  CURRICULUM_DAY_THEMES,
  CURRICULUM_PHASES,
  TOTAL_CURRICULUM_DAYS,
  buildCurriculumDayPlan,
  buildFullCurriculum,
  doneStepIds,
  getCurriculumDayTheme,
  getCurriculumPhase,
  getPhaseForDay,
  getPhaseJustCompleted,
  isCheckpointDay,
  LEGACY_DAY_EXERCISE_IDS,
  PREVIOUS_MEMORY_STEP,
} from './curriculumDatabase'

function allExerciseIdsInPlan(day: number): string[] {
  const plan = buildCurriculumDayPlan(day)
  return [
    ...plan.exercises.brainGym.map((exercise) => exercise.id),
    ...plan.exercises.rightBrainIntuition.map((exercise) => exercise.id),
    ...plan.exercises.visualization.map((exercise) => exercise.id),
    ...plan.exercises.readingIntelligence.map((exercise) => exercise.id),
  ]
}

describe('CURRICULUM_PHASES', () => {
  it('covers days 1-30 with no gaps or overlaps', () => {
    const coveredDays = new Set<number>()
    for (const phase of CURRICULUM_PHASES) {
      for (let day = phase.dayRange[0]; day <= phase.dayRange[1]; day++) {
        expect(coveredDays.has(day)).toBe(false)
        coveredDays.add(day)
      }
    }
    expect(coveredDays.size).toBe(TOTAL_CURRICULUM_DAYS)
  })
})

describe('getPhaseForDay / getCurriculumPhase', () => {
  it('maps boundary days to the correct phase', () => {
    expect(getPhaseForDay(1)).toBe(1)
    expect(getPhaseForDay(7)).toBe(1)
    expect(getPhaseForDay(8)).toBe(2)
    expect(getPhaseForDay(14)).toBe(2)
    expect(getPhaseForDay(15)).toBe(3)
    expect(getPhaseForDay(21)).toBe(3)
    expect(getPhaseForDay(22)).toBe(4)
    expect(getPhaseForDay(30)).toBe(4)
  })
  it('throws for out-of-range days', () => {
    expect(() => getPhaseForDay(0)).toThrow()
    expect(() => getPhaseForDay(31)).toThrow()
  })
  it('getCurriculumPhase returns the matching phase descriptor', () => {
    expect(getCurriculumPhase(3).title).toContain('Palace')
  })
})

describe('CURRICULUM_DAY_THEMES', () => {
  it('has exactly 30 entries, days 1-30 in order with no gaps', () => {
    expect(CURRICULUM_DAY_THEMES.map((theme) => theme.day)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1))
  })
  it('every theme has a non-empty title and focus', () => {
    for (const theme of CURRICULUM_DAY_THEMES) {
      expect(theme.title.length).toBeGreaterThan(0)
      expect(theme.focus.length).toBeGreaterThan(0)
    }
  })
  it('getCurriculumDayTheme finds the right entry', () => {
    expect(getCurriculumDayTheme(1).title).toContain('Baseline')
    expect(getCurriculumDayTheme(30).title).toContain('Final Certification')
  })
})

describe('CHECKPOINT_DAYS / isCheckpointDay', () => {
  it('matches the documented checkpoint days', () => {
    expect(CHECKPOINT_DAYS).toEqual([1, 7, 14, 21, 30])
  })
  it('flags checkpoint and non-checkpoint days correctly', () => {
    expect(isCheckpointDay(1)).toBe(true)
    expect(isCheckpointDay(21)).toBe(true)
    expect(isCheckpointDay(2)).toBe(false)
  })
})

describe('getPhaseJustCompleted', () => {
  it('returns the phase whose last day this is, for Days 7/14/21', () => {
    expect(getPhaseJustCompleted(7)).toBe(1)
    expect(getPhaseJustCompleted(14)).toBe(2)
    expect(getPhaseJustCompleted(21)).toBe(3)
  })

  it('returns null for Day 30 — no Phase 5 to transition into', () => {
    expect(getPhaseJustCompleted(30)).toBeNull()
  })

  it('returns null for every non-phase-boundary day', () => {
    expect(getPhaseJustCompleted(1)).toBeNull()
    expect(getPhaseJustCompleted(6)).toBeNull()
    expect(getPhaseJustCompleted(15)).toBeNull()
  })
})

describe('buildCurriculumDayPlan', () => {
  it('throws for out-of-range days', () => {
    expect(() => buildCurriculumDayPlan(0)).toThrow()
    expect(() => buildCurriculumDayPlan(31)).toThrow()
    expect(() => buildCurriculumDayPlan(1.5)).toThrow()
  })

  it('only day 1 requires the mandatory baseline assessment', () => {
    expect(buildCurriculumDayPlan(1).requiresBaseline).toBe(true)
    for (let day = 2; day <= 30; day++) {
      expect(buildCurriculumDayPlan(day).requiresBaseline).toBe(false)
    }
  })

  it('every day has 2 to 4 short steps, a memory method and a main practice', () => {
    for (let day = 1; day <= TOTAL_CURRICULUM_DAYS; day++) {
      const ids = allExerciseIdsInPlan(day)
      expect(ids.length, `day ${day}`).toBeGreaterThanOrEqual(2)
      expect(ids.length, `day ${day}`).toBeLessThanOrEqual(4)
      expect(buildCurriculumDayPlan(day).exercises.readingIntelligence.length, `day ${day}`).toBeGreaterThan(0)
      const memory = buildCurriculumDayPlan(day).exercises.rightBrainIntuition.length
      expect(memory + (ids.includes('chapter-book') ? 1 : 0), `day ${day}`).toBe(1)
    }
  })

  it('is deterministic — building the same day twice yields the same plan', () => {
    expect(buildCurriculumDayPlan(15)).toEqual(buildCurriculumDayPlan(15))
  })

  it('twenty flip days, ten Daily Speed Read days, and the learner’s own book by Day 6', () => {
    const days = (id: string): number[] => Array.from({ length: 30 }, (_, i) => i + 1).filter((day) => allExerciseIdsInPlan(day).includes(id))
    expect(days('daily-rsvp')).toEqual([1, 4, 7, 10, 14, 17, 21, 24, 27, 30])
    expect(days('flip-reading')).toEqual(Object.keys(FLIP_DAYS).map(Number))
    expect(days('flip-reading')).toHaveLength(20)
    expect(Object.entries(FLIP_DAYS).filter(([, flip]) => flip.book === 'own').map(([day]) => Number(day))).toEqual([6, 13, 19, 22, 25, 28, 29])
    // Fast riffling starts only after the gentle first weeks.
    expect(Math.min(...Object.entries(FLIP_DAYS).filter(([, flip]) => flip.mode === 'advance').map(([day]) => Number(day)))).toBe(11)
  })

  it('focus and eye practice comes two to four times a week, never every day', () => {
    for (const [from, to] of [[1, 7], [8, 14], [15, 21], [22, 30]] as const) {
      const n = Array.from({ length: to - from + 1 }, (_, i) => from + i).filter((day) => buildCurriculumDayPlan(day).exercises.brainGym.length > 0).length
      expect(n).toBeGreaterThanOrEqual(2)
      expect(n).toBeLessThanOrEqual(4)
    }
  })

  // The drills taken out on 30 Dec 2026 (founder): no clear link to reading or remembering a book.
  it('the retired drills are in no day', () => {
    const RETIRED = ['fast-pattern-blinking', 'cross-lateral-tap', 'number-flash', 'symbol-flash', 'mixed-flash', 'dual-stream-split-reader', 'quantum-mental-rotation']
    for (let day = 1; day <= TOTAL_CURRICULUM_DAYS; day++) for (const id of RETIRED) expect(allExerciseIdsInPlan(day), `day ${day}`).not.toContain(id)
  })

  it('never schedules the same exercise twice on one day', () => {
    for (let day = 1; day <= TOTAL_CURRICULUM_DAYS; day++) {
      const ids = allExerciseIdsInPlan(day)
      expect(new Set(ids).size, `day ${day}`).toBe(ids.length)
    }
  })

  it('memory methods go from easy to hard, and palaces come before Chapter & Book, which follows the flip', () => {
    const firstDay = (id: string): number => Array.from({ length: 30 }, (_, i) => i + 1).find((day) => allExerciseIdsInPlan(day).includes(id))!
    const order = ['story-method', 'peg-method', 'names-and-faces', 'number-pictures', 'memory-palace', 'my-palaces', 'keyword-method', 'chapter-book'].map(firstDay)
    expect(order).toEqual([...order].sort((a, b) => a - b))
    for (const day of [22, 25, 28]) expect(buildCurriculumDayPlan(day).exercises.readingIntelligence.map((e) => e.id)).toEqual(['flip-reading', 'chapter-book'])
  })

  it('a learner part-way through a day who already did the old memory step keeps it as done', () => {
    expect(PREVIOUS_MEMORY_STEP[12]).toBe('pictorial-essence-sprint')
    expect(doneStepIds(12, ['pictorial-essence-sprint']).has('number-pictures')).toBe(true)
    expect(doneStepIds(12, []).has('number-pictures')).toBe(false)
    expect(doneStepIds(5, ['story-method']).has('peg-method')).toBe(true)
  })

  it('a day finished under the old plan needs nothing more under the new one', () => {
    for (let day = 1; day <= TOTAL_CURRICULUM_DAYS; day++) {
      const [focus, memory, calm, reading] = LEGACY_DAY_EXERCISE_IDS[day]!
      const done = doneStepIds(day, [focus, memory, calm, ...reading])
      for (const id of allExerciseIdsInPlan(day).filter((x) => x !== 'chapter-book')) expect(done.has(id), `day ${day} ${id}`).toBe(true)
    }
  })

  it('no day mentions eye training, energies, holograms or intuition in its theme', () => {
    for (const theme of CURRICULUM_DAY_THEMES) expect(`${theme.title} ${theme.focus}`).not.toMatch(/ocular|eye|energy|hologram|intuiti|RSVP/i)
  })

})

describe('buildFullCurriculum', () => {
  it('returns all 30 days in order', () => {
    const fullCurriculum = buildFullCurriculum()
    expect(fullCurriculum).toHaveLength(30)
    expect(fullCurriculum.map((plan) => plan.day)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1))
  })
})
