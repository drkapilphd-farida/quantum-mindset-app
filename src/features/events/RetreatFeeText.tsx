'use client'

import { useEffect, useState } from 'react'
import { RESIDENTIAL_FEE_INR, dayMonth, inrText, residentialFee, type ResidentialId } from '@/config/residentialRetreats'

// The residential fee, worked out from the clock: ₹27,000 early bird until 15 days before arrival,
// then ₹30,000 on its own. Renders the server's answer first (so the page matches), then re-checks
// in the browser, because the page may have been cached before the early bird ended.
export function useResidentialFee(id: ResidentialId, serverNowMs: number): ReturnType<typeof residentialFee> {
  const [fee, setFee] = useState(() => residentialFee(id, serverNowMs))
  useEffect(() => setFee(residentialFee(id, Date.now())), [id])
  return fee
}

export function RetreatFeeText({ id, lang, variant, serverNowMs }: { id: ResidentialId; lang: 'en' | 'hi'; variant: 'line' | 'amount' | 'early'; serverNowMs: number }): React.JSX.Element {
  const fee = useResidentialFee(id, serverNowMs)
  const until = dayMonth(fee.earlyLastDay, lang)
  if (variant === 'amount') return <span data-retreat-fee={fee.amountInr}>{inrText(fee.amountInr)}</span>
  if (variant === 'early') {
    return fee.early ? (
      <span data-retreat-early>
        {lang === 'hi' ? `Early bird: ${until} तक ${inrText(fee.amountInr)}, फिर ${inrText(RESIDENTIAL_FEE_INR)}` : `Early bird: ${inrText(fee.amountInr)} until ${until}, then ${inrText(RESIDENTIAL_FEE_INR)}`}
      </span>
    ) : (
      <span />
    )
  }
  return (
    <span data-retreat-fee={fee.amountInr}>
      {fee.early
        ? lang === 'hi'
          ? `${inrText(fee.amountInr)} Early bird (${until} तक), फिर ${inrText(RESIDENTIAL_FEE_INR)} · रहना, सात्विक भोजन और training शामिल`
          : `${inrText(fee.amountInr)} early bird (until ${until}), then ${inrText(RESIDENTIAL_FEE_INR)} · stay, sattvic food and training included`
        : lang === 'hi'
          ? `${inrText(fee.amountInr)} · रहना, सात्विक भोजन और training शामिल`
          : `${inrText(fee.amountInr)} · stay, sattvic food and training included`}
    </span>
  )
}
