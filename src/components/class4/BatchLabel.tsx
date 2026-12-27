'use client'

import { useEffect, useState } from 'react'
import { batchLabelEn, batchLabelHi, nextBatch } from '@/lib/fourDayBatch'

// The next batch dates ("7–10 जनवरी"), in IST. The page is built ahead of time, so the label is
// recomputed in the browser: it never shows a batch that has already finished.
export function BatchLabel({ initial, lang = 'hi' }: { initial: string; lang?: 'hi' | 'en' }): React.JSX.Element {
  const [label, setLabel] = useState(initial)
  useEffect(() => {
    const b = nextBatch(new Date())
    setLabel(lang === 'en' ? batchLabelEn(b) : batchLabelHi(b))
  }, [lang])
  return <>{label}</>
}
