import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { mindKundali } from './mindKundali'

const dir = join(process.cwd(), 'public/mind-kundali')
const text = JSON.stringify(mindKundali)

describe('Mind Kundali copy around the app', () => {
  it('follows the home page rules: no "free", no price', () => {
    expect(text).not.toMatch(/\bfree\b|मुफ़्त|निःशुल्क|₹/i)
  })
  it('promises no money', () => {
    expect(text).not.toMatch(/guarantee|गारंटी|पैसा आएगा|get rich/i)
  })
})

describe('Mind Kundali files', () => {
  it('ships every file the page loads', () => {
    for (const f of ['astronomy.js', 'kundli.js', 'stars.js', 'place.js', 'arth.js', 'phal.js', 'en.js', 'app.js', 'mk.css', 'fonts.css', 'manifest.json', 'manifest-hi.json', 'icon-192.png', 'icon-512.png']) {
      expect(existsSync(join(dir, f)), f).toBe(true)
    }
    // 40 name buckets + 20 PIN buckets of the birth place list
    expect(readdirSync(join(dir, 'p'))).toHaveLength(60)
  })
  it('calls no outside service: the app keeps working on its own', () => {
    const app = ['kundli.js', 'place.js', 'app.js'].map((f) => readFileSync(join(dir, f), 'utf8')).join('\n')
    expect(app).not.toMatch(/anthropic|openai|claude\.ai/i)
    expect((app.match(/fetch\(/g) ?? []).length).toBe(1)
  })
  it('keeps every style inside .mk', () => {
    const css = readFileSync(join(dir, 'mk.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    const selectors = [...css.matchAll(/(?:^|[{}])\s*([^{}@]+)\{/g)].flatMap((m) => (m[1] ?? '').split(',').map((s) => s.trim()))
    expect(selectors.filter((s) => s !== '' && !s.startsWith('.mk'))).toEqual([])
  })
})
