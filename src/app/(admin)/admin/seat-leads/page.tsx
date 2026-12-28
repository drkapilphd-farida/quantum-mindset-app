import type { Metadata } from 'next'
import { listSiteEvents, listSiteLeads, type SiteLeadRecord } from '@/features/site-leads/admin/data'
import { PERIODS, PERIOD_LABELS, funnelFor, percent, tapsBySource, type Group } from '@/features/site-leads/funnel'

export const dynamic = 'force-dynamic'
export const fetchCache = 'force-no-store'

export const metadata: Metadata = { title: 'Seat requests and counts — Admin', robots: { index: false, follow: false } }

const when = (iso: string): string => new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })

function LeadList({ rows, empty }: { rows: SiteLeadRecord[]; empty: string }): React.JSX.Element {
  if (rows.length === 0) return <div className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">{empty}</div>
  return (
    <ul className="flex flex-col gap-2">
      {rows.map((r) => (
        <li key={r.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-lg border p-3 text-sm" data-site-lead={r.id}>
          <span className="font-semibold">{r.name}</span>
          <a className="underline" href={`https://wa.me/${r.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer">{r.phone}</a>
          {r.city !== null && <span>{r.city}</span>}
          <span className="text-muted-foreground">
            {when(r.createdAt)}
            {r.source !== null && r.kind === 'seat' ? ` · button: ${r.source}` : ''}
            {r.batch !== null ? ` · ${r.batch}` : ''}
            {r.kind === 'kundali' ? (r.consent ? ' · agreed to messages' : ' · did not agree to messages') : ''}
            {r.lang === 'hi' ? ' · Hindi page' : ''}
            {r.utm !== null ? ` · ${r.utm}` : ''}
          </span>
        </li>
      ))}
    </ul>
  )
}

function FunnelTable({ group, rows, title }: { group: Group; rows: Awaited<ReturnType<typeof listSiteEvents>>['rows']; title: string }): React.JSX.Element {
  const now = new Date()
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm" data-funnel={group}>
          <thead className="bg-muted text-left">
            <tr>
              <th className="p-3">Period</th>
              <th className="p-3">Visitors</th>
              <th className="p-3">Tapped the button</th>
              <th className="p-3">Opened the form</th>
              <th className="p-3">Sent the form</th>
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((p) => {
              const f = funnelFor(rows, group, p, now)
              return (
                <tr key={p} className="border-t">
                  <td className="p-3 font-medium">{PERIOD_LABELS[p]}</td>
                  <td className="p-3">{f.visitors}</td>
                  <td className="p-3">{f.tapped} <span className="text-muted-foreground">({percent(f.tapped, f.visitors)})</span></td>
                  <td className="p-3">{f.opened} <span className="text-muted-foreground">({percent(f.opened, f.tapped)})</span></td>
                  <td className="p-3">{f.submitted} <span className="text-muted-foreground">({percent(f.submitted, f.opened)})</span></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

// Seat requests (home "Book your seat" form), offline interest (/offline) and the counts: how many people
// came, tapped the button, opened the form and sent it. The % under each step is of the step before it.
export default async function AdminSeatLeadsPage(): Promise<React.JSX.Element> {
  const [leads, events] = await Promise.all([listSiteLeads(), listSiteEvents()])
  const now = new Date()
  const taps = tapsBySource(events.rows, 'all', now)
  const seat = leads.filter((l) => l.kind === 'seat')
  const off = leads.filter((l) => l.kind === 'offline')
  const lon = leads.filter((l) => l.kind === 'lonavala')
  const kundali = leads.filter((l) => l.kind === 'kundali')
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Seat requests and counts</h1>
          <p className="text-sm text-muted-foreground">
            &ldquo;Book your seat&rdquo; on the home page (English and Hindi) and the /offline form. Counts are people (one per browser visit), not clicks; automated browsers are left out.
          </p>
        </div>
        <a href="/admin/seat-leads/export" className="rounded-md border px-3 py-1.5 text-sm font-medium" data-seat-export>Export CSV</a>
      </div>
      {!events.ok && <p className="rounded-lg border border-destructive/40 bg-destructive/5 p-3 text-sm">The counts could not be read (has the migration been applied?).</p>}

      <FunnelTable group="home" rows={events.rows} title="Home page: visitors → button → form" />
      {taps.length > 0 && (
        <p className="text-sm text-muted-foreground" data-taps-by-source>
          Which button (people, all time): {taps.map((t) => `${t.source} ${t.people}`).join(' · ')}
        </p>
      )}
      <FunnelTable group="class" rows={events.rows} title="/4-day-class: visitors → button → form" />
      <FunnelTable group="lonavala" rows={events.rows} title="Lonavala page: visitors → button → form" />
      <FunnelTable group="offline" rows={events.rows} title="/offline: visitors → button → form" />

      <FunnelTable group="kundali" rows={events.rows} title="Mind Kundali: visitors → started → number form → number sent" />

      <section className="space-y-2" data-kundali-leads>
        <h2 className="text-lg font-semibold">Mind Kundali ({kundali.length})</h2>
        <LeadList rows={kundali} empty="No Mind Kundali numbers yet." />
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Seat requests ({seat.length})</h2>
        <LeadList rows={seat} empty="No seat requests yet." />
      </section>
      <section className="space-y-2" data-lonavala-leads>
        <h2 className="text-lg font-semibold">Lonavala ({lon.length})</h2>
        <LeadList rows={lon} empty="No Lonavala requests yet." />
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Offline interest ({off.length})</h2>
        <LeadList rows={off} empty="No offline interest yet." />
      </section>
    </div>
  )
}
