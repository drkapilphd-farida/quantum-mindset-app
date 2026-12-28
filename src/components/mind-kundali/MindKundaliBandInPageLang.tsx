'use client'

import { useLanguage } from '@/context/LanguageContext'
import { MindKundaliBand } from './MindKundaliBand'

/** The band on pages whose language the visitor switches in the browser (the Overthinking Test). */
export function MindKundaliBandInPageLang(): React.JSX.Element {
  const { lang } = useLanguage()
  return <MindKundaliBand lang={lang} placement="mind" />
}
