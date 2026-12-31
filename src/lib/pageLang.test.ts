import { describe, expect, it } from 'vitest'
import { pageLangForPath } from './pageLang'

describe('pageLangForPath', () => {
  it('is Hindi for /hi pages and the Hindi-only pages', () => {
    for (const p of ['/hi', '/hi/', '/hi/offline', '/hi/retreats/lonavala', '/4-day-class', '/programs/quantum-speed-reading']) expect(pageLangForPath(p), p).toBe('hi')
  })
  it('is English elsewhere, including look-alikes', () => {
    for (const p of ['/', '/offline', '/14-day-retreat', '/retreats/lonavala', '/history', '/programs/quantum-speed-reading/en', '/programs/quantum-speed-reading/en/', '/hindi-guide', '/4-day-class-old', '/4-day-class/en']) expect(pageLangForPath(p), p).toBe('en')
  })
})
