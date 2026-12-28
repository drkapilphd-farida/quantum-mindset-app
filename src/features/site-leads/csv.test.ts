import { describe, expect, it } from 'vitest'
import { siteLeadsCsv } from './csv'

const base = { id: '1', createdAt: '2027-01-05T10:00:00Z', kind: 'seat' as const, consent: false, name: 'Asha', phone: '+919876543210', city: null, source: 'hero', page: '/', batch: '7–10 January', lang: 'en', utm: null }

describe('siteLeadsCsv', () => {
  it('has a header and one line per lead', () => {
    const lines = siteLeadsCsv([base]).split('\r\n')
    expect(lines).toHaveLength(2)
    expect(lines[0]).toContain('WhatsApp')
    expect(lines[1]).toContain('+919876543210')
  })
  it('says whether a Mind Kundali visitor agreed to messages', () => {
    const [, line] = siteLeadsCsv([{ ...base, kind: 'kundali', consent: true, batch: 'Money' }]).split('\r\n')
    expect(line).toContain('Mind Kundali')
    expect(line?.endsWith(',Yes')).toBe(true)
  })
  it('defuses spreadsheet formulas and quotes commas', () => {
    const csv = siteLeadsCsv([{ ...base, name: '=HYPERLINK("x")', city: 'Delhi, NCR' }])
    expect(csv).toContain(`"'=HYPERLINK(""x"")"`)
    expect(csv).toContain('"Delhi, NCR"')
  })
})
