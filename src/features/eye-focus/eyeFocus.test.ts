import { describe, expect, it } from 'vitest'
import { eyeFocusScore, PATH, signalSteps } from './eyeFocus'

describe('Eye & Focus', () => {
  it('visits all nine points of the page', () => {
    expect(new Set(PATH).size).toBe(9)
  })

  it('never changes colour at the start or twice in a row', () => {
    for (let run = 0; run < 200; run++) {
      const steps = signalSteps()
      expect(steps.has(0)).toBe(false)
      expect(steps.size).toBeGreaterThanOrEqual(6)
      for (const step of steps) expect(steps.has(step + 1)).toBe(false)
    }
  })

  it('tapping all the time does not score', () => {
    expect(eyeFocusScore(8, 8, 0)).toBe(100)
    expect(eyeFocusScore(6, 8, 2)).toBe(50)
    expect(eyeFocusScore(8, 8, 16)).toBe(0)
  })
})
