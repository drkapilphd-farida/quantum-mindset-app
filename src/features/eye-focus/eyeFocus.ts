// Eye & Focus: a soft dot visits the page's nine points; tap when it changes
// colour. One minute to settle attention before reading — it trains noticing,
// and makes no claim about eyesight. Pure logic only.

export const EYE_FOCUS_EXERCISE_ID = 'eye-focus'
/** The dot rests this long at each point (it glides there first). */
export const STEP_MS = 2_000
export const REST_SECONDS = 12

/** Row by row, then the corners and the middle: the same nine points as Flip Reading. */
export const PATH: readonly number[] = [0, 1, 2, 5, 4, 3, 6, 7, 8, 4, 0, 4, 8, 4, 2, 4, 6, 4, 1, 7, 4, 3, 5, 4]

export function pointAt(index: number): { x: number; y: number } {
  return { x: [16, 50, 84][index % 3]!, y: [14, 50, 86][Math.floor(index / 3)]! }
}

/** Which steps change colour: about one in three, never two in a row and never the first. */
export function signalSteps(rng: () => number = Math.random): ReadonlySet<number> {
  const steps = new Set<number>()
  for (let block = 0; block * 3 + 1 < PATH.length; block++) {
    let step = block * 3 + 1 + Math.floor(rng() * 3)
    if (steps.has(step - 1)) step += 1
    if (step < PATH.length) steps.add(step)
  }
  return steps
}

/** Signals caught, with each tap at the wrong time taking one away. */
export function eyeFocusScore(caught: number, signals: number, wrongTaps: number): number {
  if (signals <= 0) return 0
  return Math.max(0, Math.round(((caught - Math.min(caught, wrongTaps)) / signals) * 100))
}
