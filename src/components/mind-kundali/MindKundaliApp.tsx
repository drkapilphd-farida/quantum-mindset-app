'use client'

import { useEffect, useRef } from 'react'
import type { Lang } from '@/lib/i18n'
import { submitKundaliLead } from '@/features/site-leads/actions'
import { currentPagePath, trackKundali, trackVisit } from '@/features/site-leads/client/track'
import { readUtmParams } from '@/lib/analytics/utm'

// Runs the Mind Kundali app (plain scripts in public/mind-kundali) inside the site. The app computes
// everything in the browser: birth details never leave the phone. The one thing sent to us is the
// name + WhatsApp number form, through the server action below.

type LeadResult = { ok: boolean; field?: string }
type Host = {
  lang: Lang
  live: true
  base: string
  homeHref: string
  saveLead: (data: Record<string, unknown>) => Promise<LeadResult>
  track: (event: 'cta_click' | 'form_open' | 'form_submit') => void
  onLang: (lang: Lang) => void
}

declare global {
  interface Window {
    MindKundali?: { mount: (root: HTMLElement, host: Host) => () => void }
  }
}

const BASE = '/mind-kundali/'
const SCRIPTS = ['astronomy', 'kundli', 'stars', 'place', 'arth', 'phal', 'en', 'app']

function loadScript(name: string): Promise<void> {
  const id = `mk-script-${name}`
  const existing = document.getElementById(id)
  if (existing?.dataset.ready === '1') return Promise.resolve()
  return new Promise((resolve, reject) => {
    const el = existing instanceof HTMLScriptElement ? existing : document.createElement('script')
    el.addEventListener('load', () => {
      el.dataset.ready = '1'
      resolve()
    })
    el.addEventListener('error', () => {
      el.remove()
      reject(new Error(name))
    })
    if (el !== existing) {
      el.id = id
      el.src = `${BASE}${name}.js`
      el.async = false
      document.head.appendChild(el)
    }
  })
}

export function MindKundaliApp({ lang, html, retryText }: { lang: Lang; html: string; retryText: string }): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    trackVisit(lang)
    let unmount: (() => void) | undefined
    let cancelled = false
    let current: Lang = lang
    Promise.all(SCRIPTS.map(loadScript))
      .then(() => {
        const root = ref.current
        if (cancelled || root === null || window.MindKundali === undefined) return
        unmount = window.MindKundali.mount(root, {
          lang,
          live: true,
          base: BASE,
          homeHref: lang === 'hi' ? '/hi' : '/',
          saveLead: async (data) => {
            const result = await submitKundaliLead({ ...data, page: currentPagePath(), utm: readUtmParams() })
            return result.success ? { ok: true } : { ok: false, field: result.field }
          },
          track: (event) => trackKundali(event, current),
          onLang: (next) => {
            current = next
          },
        })
      })
      .catch(() => {
        const note = ref.current?.querySelector('[data-mk-wait]')
        if (note) note.textContent = retryText
      })
    return () => {
      cancelled = true
      unmount?.()
    }
  }, [lang, retryText])

  // The server-rendered words stay until the app replaces them (also what search engines read).
  return <div ref={ref} className="mk" lang={lang} data-v="home" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
}
