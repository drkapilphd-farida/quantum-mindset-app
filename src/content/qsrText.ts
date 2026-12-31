import { qsr, type QsrContent, type QsrLang } from './qsrPage'
import { qsrEn } from './qsrPage.en'

/** The page's wording in one language. */
export const qsrText = (lang: QsrLang): QsrContent => (lang === 'en' ? qsrEn : qsr)
