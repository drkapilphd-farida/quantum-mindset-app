import { SITE_URL } from './siteUrl'

/**
 * The permanent (301) address for a request that came to the bare domain (mindurmind.org.in, no www):
 * the same path and query on www. null for every other host (www itself, app./habit. subdomains, run.app
 * preview tags, localhost) and for /api routes (webhooks must not be redirected).
 */
export function apexToWwwTarget(host: string | null, pathname: string, search: string): string | null {
  if (host === null) return null
  const bare = host.split(':')[0]?.toLowerCase()
  const siteHost = new URL(SITE_URL).hostname // www.mindurmind.org.in
  if (bare !== siteHost.replace(/^www\./, '')) return null
  if (pathname === '/api' || pathname.startsWith('/api/')) return null
  return `${SITE_URL}${pathname}${search}`
}
