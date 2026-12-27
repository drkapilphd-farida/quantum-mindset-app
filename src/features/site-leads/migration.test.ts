import fs from 'node:fs'
import { describe, expect, it } from 'vitest'

// RLS shape of site_leads / site_events: the form may only INSERT a fresh lead; nobody reads through the public API.
const sql = fs.readFileSync('supabase/migrations/20261228000001_site_leads_and_events.sql', 'utf8')
const code = sql.replace(/--.*$/gm, '')

describe('20261228000001_site_leads_and_events migration', () => {
  it('turns RLS on for both tables', () => {
    expect(code).toMatch(/ALTER TABLE public\.site_leads ENABLE ROW LEVEL SECURITY/)
    expect(code).toMatch(/ALTER TABLE public\.site_events ENABLE ROW LEVEL SECURITY/)
  })
  it('has exactly one policy: INSERT on site_leads as a new lead without notes', () => {
    const policies = [...code.matchAll(/CREATE POLICY[\s\S]*?;/g)].map((m) => m[0])
    expect(policies).toHaveLength(1)
    expect(policies[0]).toMatch(/ON public\.site_leads\s+FOR INSERT\s+TO anon, authenticated\s+WITH CHECK \(status = 'new' AND notes IS NULL\)/)
    expect(code).not.toMatch(/FOR (SELECT|UPDATE|DELETE|ALL)/)
    expect(code).not.toMatch(/GRANT /i)
  })
  it('the offline form always carries a city and consent', () => {
    expect(code).toContain("kind <> 'offline' OR (city IS NOT NULL AND consent)")
  })
  it('is add-only', () => {
    expect(code).not.toMatch(/\bDROP\b/i)
    expect(code.match(/ALTER TABLE public\.(\w+)/g)?.every((m) => /site_leads|site_events/.test(m))).toBe(true)
  })
  it('stores no name or number in the event log', () => {
    const events = /CREATE TABLE public\.site_events \(([\s\S]*?)\);/.exec(code)?.[1] ?? ''
    expect(events).not.toMatch(/\bname\b|\bphone\b/)
  })
})
