import type { SiteLeadRecord } from './admin/data'

// CSV of the seat / offline leads. A cell that starts with = + - @ is prefixed with ' so a
// spreadsheet never runs it as a formula.
const cell = (value: string | null): string => {
  const text = value ?? ''
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return /[",\n\r]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

export function siteLeadsCsv(rows: SiteLeadRecord[]): string {
  const header = ['Date (IST)', 'Type', 'Name', 'WhatsApp', 'City', 'Button', 'Page', 'Batch shown', 'Language', 'UTM', 'Agreed to messages']
  const lines = rows.map((r) =>
    [
      new Date(r.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }),
      r.kind === 'kundali' ? 'Mind Kundali' : r.kind === 'offline' ? 'Offline interest' : r.kind === 'lonavala' ? 'Lonavala' : 'Seat',
      r.name,
      r.phone,
      r.city,
      r.source,
      r.page,
      r.batch,
      r.lang === 'hi' ? 'Hindi' : 'English',
      r.utm,
      r.kind === 'kundali' || r.kind === 'offline' ? (r.consent ? 'Yes' : 'No') : null,
    ]
      .map(cell)
      .join(','),
  )
  return [header.join(','), ...lines].join('\r\n')
}
