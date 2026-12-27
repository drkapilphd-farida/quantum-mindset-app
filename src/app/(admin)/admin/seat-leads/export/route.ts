import { NextResponse } from 'next/server'
import { currentAdminEmail } from '@/features/live-classes/admin/data'
import { listSiteLeads } from '@/features/site-leads/admin/data'
import { siteLeadsCsv } from '@/features/site-leads/csv'

export const dynamic = 'force-dynamic'

// CSV export of the seat and offline leads. Route handlers don't pass through the admin layout, so the admin check is repeated here.
export async function GET(): Promise<NextResponse> {
  if ((await currentAdminEmail()) === null) return new NextResponse('Not authorized', { status: 403 })
  const csv = siteLeadsCsv(await listSiteLeads())
  const date = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  return new NextResponse('\uFEFF' + csv, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="seat-leads-${date}.csv"`, 'Cache-Control': 'no-store' },
  })
}
