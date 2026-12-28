import { describe, expect, it } from 'vitest'
import { LEGACY_REDIRECTS } from './legacyRedirects'

const find = (source: string): { destination: string; statusCode: number } | undefined => LEGACY_REDIRECTS.find((r) => r.source === source && r.has === undefined)

describe('legacy redirects', () => {
  it('sends each indexed old WordPress URL to the closest current page with a 301', () => {
    expect(find('/faq')).toMatchObject({ destination: '/#faq', statusCode: 301 })
    expect(find('/testimonials')).toMatchObject({ destination: '/#proof', statusCode: 301 })
    expect(find('/personalclass')).toMatchObject({ destination: '/personal-sessions', statusCode: 301 })
    expect(find('/anxiety')).toMatchObject({ destination: '/stress-anxiety-support', statusCode: 301 })
    for (const old of ['/free', '/elementor-landing-page-1483']) {
      expect(find(old)).toMatchObject({ destination: '/', statusCode: 301 })
    }
  })

  it('sends every old telepathy, traders, Vadodara and retreat URL to its new 1-on-1 page (program pages, Nov 2026)', () => {
    const expected: Record<string, string> = {
      '/telepathy-workshop': '/antaryatra#telepathy',
      '/telepathy-workshop/en': '/antaryatra#telepathy',
      '/telepathy-workshop/hi': '/hi/antaryatra#telepathy',
      '/telepathy-workshop/online': '/14-day-retreat',
      '/telepathy-online-workshop': '/14-day-retreat',
      '/telepathy-workshop/booked': '/antaryatra#telepathy',
      '/telepathy-workshop/traders': '/intuition-for-traders',
      '/vadodara': '/',
      '/telepathycourse': '/antaryatra#telepathy',
      '/telepathy-mind-reading-offline': '/antaryatra#telepathy',
      '/about-us-telepathy': '/antaryatra#telepathy',
      '/retreats': '/14-day-retreat',
      '/21-day-retreat': '/14-day-retreat',
      '/online-retreat': '/14-day-retreat',
      '/calm-mind-batch': '/14-day-retreat',
      '/retreats/online-11-day': '/14-day-retreat',
      '/retreats/residential': '/offline#rishikesh',
      '/workshops': '/personal-sessions',
    }
    for (const [source, destination] of Object.entries(expected)) {
      expect(find(source), source).toMatchObject({ destination, statusCode: 301 })
    }
  })

  it('keeps one practices page and one retreats page, in the visitor\'s language (Dec 2026)', () => {
    expect(find('/telepathy')?.destination).toBe('/antaryatra#telepathy')
    expect(find('/samadhi-meditation')?.destination).toBe('/antaryatra#samadhi')
    expect(find('/retreats/lonavala')?.destination).toBe('/offline#lonavala')
    expect(LEGACY_REDIRECTS.find((r) => r.source === '/cosmic-fusion')?.destination).toBe('/hi/antaryatra#cosmic')
    for (const page of ['/antaryatra', '/hi/antaryatra', '/offline', '/hi/offline']) expect(find(page)).toBeUndefined()
  })

  it('sends the old 1-on-1 page to /personal-sessions', () => {
    expect(find('/mentoring/personal-class')).toMatchObject({ destination: '/personal-sessions', statusCode: 301 })
  })

  it('sends /en to the English homepage at / (Phase 4.3)', () => {
    expect(find('/en')).toMatchObject({ destination: '/', statusCode: 301 })
  })

  it('sends /courses (the removed empty catalog page) home (Phase 5)', () => {
    expect(find('/courses')).toMatchObject({ destination: '/', statusCode: 301 })
  })

  it('sends the old franchise page to /partner', () => {
    expect(LEGACY_REDIRECTS).toContainEqual({ source: '/franchise-individual', destination: '/partner', statusCode: 301 })
  })

  it('uses only unique sources and permanent 301s', () => {
    const sources = LEGACY_REDIRECTS.map((r) => `${r.source} ${r.has?.[0]?.value ?? ''}`)
    expect(new Set(sources).size).toBe(sources.length)
    expect(LEGACY_REDIRECTS.every((r) => r.statusCode === 301)).toBe(true)
  })
})

describe('Sharp Brain renamed back to Quantum Speed Reading', () => {
  it('301s the old program URL and every sub-path to the new one', () => {
    expect(find('/programs/sharp-brain')?.destination).toBe('/programs/quantum-speed-reading')
    expect(find('/programs/sharp-brain/:path*')?.destination).toBe('/programs/quantum-speed-reading/:path*')
  })
  it('has no redirect from the new URL (no loop)', () => {
    expect(find('/programs/quantum-speed-reading')).toBeUndefined()
    expect(find('/programs/quantum-speed-reading/:path*')).toBeUndefined()
  })
})

describe('Starter closed to new buyers', () => {
  it('sends the old Starter landing page and its sub-paths to the Quantum Speed Reading program', () => {
    expect(find('/programs/habit-builder')?.destination).toBe('/programs/quantum-speed-reading')
    expect(find('/programs/habit-builder/:path*')?.destination).toBe('/programs/quantum-speed-reading')
  })

  it('sends the old Eye Foundation pages to their current replacements (Phase 2)', () => {
    const to = (source: string): string | undefined => LEGACY_REDIRECTS.find((r) => r.source === source && r.has === undefined)?.destination
    expect(to('/labs/sharp-brain/eye-warm-up')).toBe('/labs/sharp-brain/calm-breathing')
    expect(to('/labs/sharp-brain/eye-stretch')).toBe('/labs/sharp-brain/brain-gym')
    expect(to('/labs/sharp-brain/eye-span')).toBe('/labs/sharp-brain/visual-span')
    expect(to('/labs/sharp-brain/regression-control')).toBe('/labs/sharp-brain/guided-paragraph-reading-mode')
    for (const slug of ['reading-speed', 'rsvp', 'preparation']) expect(to(`/labs/sharp-brain/${slug}`)).toBe('/labs/sharp-brain/thirty-day-curriculum')
  })

  it('sends the old Sensory Imagery Builder page to Memory Palace (Deploy 5)', () => {
    expect(LEGACY_REDIRECTS.find((r) => r.source === '/labs/sharp-brain/sensory-hologram-builder')).toMatchObject({ destination: '/labs/sharp-brain/memory-palace', statusCode: 301 })
  })
})
