// The language of a page, for <html lang>. Hindi pages: everything under /hi, and the two pages written
// only in Hindi (/4-day-class and the Quantum Speed Reading page). The middleware sends this to the root layout.
export const PAGE_LANG_HEADER = 'x-page-lang'

const HINDI_ONLY = ['/4-day-class', '/programs/quantum-speed-reading']

export function pageLangForPath(pathname: string): 'hi' | 'en' {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/hi' || path.startsWith('/hi/')) return 'hi'
  return HINDI_ONLY.some((p) => path === p || path.startsWith(`${p}/`)) ? 'hi' : 'en'
}
