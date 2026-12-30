import { describe, expect, it, vi } from 'vitest'

vi.mock('@/lib/supabase/server', () => ({ createClient: vi.fn() }))
vi.mock('@/lib/subscription/getIsPaidUser', () => ({ getIsPaidUser: vi.fn() }))
vi.mock('./actions/getCurriculumDayCompletions', () => ({ getCurriculumDayCompletions: vi.fn() }))

const { exerciseOpenInPlan, planDaysWithStep } = await import('./planExerciseAccess')
const upTo = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1)

// Founder rule (9 Nov 2026): inside the plan, the plan's order is the only order.
describe('exercise pages inside the 30-day plan', () => {
  it('knows which days each exercise belongs to; a drill retired from the plan belongs to none', () => {
    expect(planDaysWithStep('chapter-book')).toEqual([22, 25, 28])
    expect(planDaysWithStep('eye-focus')).toEqual([3, 8, 15, 22])
    expect(planDaysWithStep('phrase-reading')).toEqual([])
    expect(planDaysWithStep('number-flash')).toEqual([])
  })

  it('an exercise opens with the first plan day that has it, as each previous day is finished', () => {
    expect(exerciseOpenInPlan('chapter-book', upTo(21), true)).toBe(true)
    expect(exerciseOpenInPlan('chapter-book', upTo(20), true)).toBe(false)
  })

  it('never opens a day not earned, and needs access for a new day', () => {
    expect(exerciseOpenInPlan('chapter-book', upTo(21), false)).toBe(false)
    // A day already completed stays open (practice again).
    expect(exerciseOpenInPlan('chapter-book', upTo(22), false)).toBe(true)
  })
})
