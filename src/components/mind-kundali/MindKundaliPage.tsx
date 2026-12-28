import type { Lang } from '@/lib/i18n'
import { mindKundali } from '@/content/mindKundali'
import { MindKundaliApp } from './MindKundaliApp'

// /mind-kundali (English) and /hi/mind-kundali (Hindi). No site header, footer or WhatsApp button:
// one thing on the page (the owner's rule for tests, Nov 2026). The app has its own link back to the site.
export default function MindKundaliPage({ lang }: { lang: Lang }): React.JSX.Element {
  const { h1, lead } = mindKundali.intro
  const wait = lang === 'hi' ? 'आसमान खुल रहा है…' : 'Opening the sky…'
  const html = `<div class="wrap"><header><div><b>Mind Kundali</b></div></header><div class="stage"></div><main id="mk-panel"><h1>${h1[lang]}</h1><p class="lead">${lead[lang]}</p><p data-mk-wait>${wait}</p></main></div>`
  return (
    <>
      <link rel="stylesheet" href="/mind-kundali/fonts.css" precedence="default" />
      <link rel="stylesheet" href="/mind-kundali/mk.css" precedence="default" />
      <MindKundaliApp lang={lang} html={html} retryText={lang === 'hi' ? 'Page पूरा नहीं खुला। Internet जाँचकर फिर खोलिए।' : 'The page did not open fully. Check your internet and open it again.'} />
    </>
  )
}
