import { describe, expect, it } from 'vitest'
import { navItemsFor } from './navItems'

describe('sidebar items', () => {
  it('app domain: Quantum Speed Reading opens the 30-day plan, then Flip Reading, Memory Studio and Live Classes (no Document Studio)', () => {
    const items = navItemsFor('app', false)
    expect(items.map((item) => item.href)).toEqual(['/dashboard', '/labs/sharp-brain/thirty-day-curriculum', '/labs/flip-reading', '/memory-studio', '/masterclasses'])
    expect(items.find((item) => item.href === '/masterclasses')?.labelKey).toBe('nav.liveClasses')
    expect(items.find((item) => item.href === '/labs/sharp-brain/thirty-day-curriculum')?.label).toBe('Quantum Speed Reading')
    expect(items.find((item) => item.href === '/memory-studio')?.labelKey).toBe('nav.memoryStudio')
  })

  it('habit domain is unchanged', () => {
    expect(navItemsFor('habit', true).map((item) => item.href)).toEqual(['/dashboard', '/labs/sharp-brain/journey/analytics', '/settings'])
    expect(navItemsFor('habit', false).map((item) => item.href)).toEqual(['/dashboard', '/settings'])
  })
})
