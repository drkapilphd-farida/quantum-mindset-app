// The language of a page, for <html lang>. Hindi pages: everything under /hi, /4-day-class, and the
// Quantum Speed Reading page (its English version is at /en under it). The middleware sends this to the root layout.
export const PAGE_LANG_HEADER = 'x-page-lang'

const HINDI_ONLY = ['/4-day-class', '/programs/quantum-speed-reading']

export function pageLangForPath(pathname: string): 'hi' | 'en' {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/hi' || path.startsWith('/hi/')) return 'hi'
  if (path === '/programs/quantum-speed-reading/en' || path === '/4-day-class/en') return 'en'
  return HINDI_ONLY.some((p) => path === p || path.startsWith(`${p}/`)) ? 'hi' : 'en'
}
