import { Fraunces, Noto_Serif_Devanagari } from 'next/font/google'

// Page headings: Fraunces (English) and Noto Serif Devanagari (Hindi). Body
// fonts (Inter, Noto Sans Devanagari) are already loaded site-wide. Neither is
// preloaded; each file downloads only for the script the page shows.
const fraunces = Fraunces({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-r21-fraunces', display: 'swap' })
const devaSerif = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['500', '600', '700'], variable: '--font-r21-deva-serif', display: 'swap', preload: false })

export default function FourDayClassLayout({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <div className={`${fraunces.variable} ${devaSerif.variable}`}>{children}</div>
}
