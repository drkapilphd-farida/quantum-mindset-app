import { Fraunces, Noto_Serif_Devanagari } from 'next/font/google'

// Heading fonts of the "r21" look (deep blue + gold): Fraunces (English) and Noto Serif Devanagari
// (Hindi). Used by /4-day-class and the home page so both look the same. Not preloaded.
const fraunces = Fraunces({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-r21-fraunces', display: 'swap' })
const devaSerif = Noto_Serif_Devanagari({ subsets: ['devanagari'], weight: ['500', '600', '700'], variable: '--font-r21-deva-serif', display: 'swap', preload: false })

export const r21FontClasses = `${fraunces.variable} ${devaSerif.variable}`
