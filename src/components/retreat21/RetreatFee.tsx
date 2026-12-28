'use client'

import { useState } from 'react'
import { Check, Gift, MessageCircle } from 'lucide-react'
import { startRetreatCheckout } from '@/features/retreat-checkout/actions'
import { RETREAT_BOOK_FALLBACK_MESSAGE, RETREAT_PRICE_INR, REFER_FRIEND_MESSAGE, whatsappHref, type RetreatOption } from '@/config/retreat21'
import { track } from '@/lib/fbq'
import type { Retreat21Copy } from '@/content/retreat21'
import { CheckList, OutlineButton } from './ui'

// The fee card: three seats (Part 1, Part 2, both). A button asks the server for a fresh
// Razorpay link for that seat and opens it. If the link cannot be made, the visitor gets a
// WhatsApp message prefilled with the seat they chose, so no button is ever dead.
export function RetreatFee({ copy, items, lang }: { copy: Retreat21Copy['fee']; items: string[]; lang: 'en' | 'hi' }): React.JSX.Element {
  const [busy, setBusy] = useState<RetreatOption | null>(null)
  const [failed, setFailed] = useState<RetreatOption | null>(null)

  async function buy(option: RetreatOption): Promise<void> {
    if (busy !== null) return
    setBusy(option)
    setFailed(null)
    track('InitiateCheckout', { content_name: '14-Day Online Retreat', currency: 'INR', value: RETREAT_PRICE_INR[option] })
    try {
      const result = await startRetreatCheckout({ option })
      if (result.ok) {
        window.location.assign(result.url)
        return
      }
      setFailed(option)
    } catch {
      setFailed(option)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="mx-auto max-w-[760px] overflow-hidden rounded-[2rem] border border-r21-gold/40 bg-white shadow-[0_30px_80px_-30px_rgba(27,31,74,0.45)]">
      <div className="bg-r21-night px-6 py-7 text-center text-r21-cream sm:px-10">
        <h2 id="r21-fee-title" className="r21-h text-[26px] sm:text-[32px]">{copy.title}</h2>
      </div>
      <div className="space-y-7 p-5 sm:p-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {copy.options.map((o) => {
            const featured = o.id === 'both'
            return (
              <div key={o.id} data-retreat-option={o.id} className={`flex flex-col rounded-2xl border p-5 ${featured ? 'border-r21-gold bg-r21-gold/15 sm:-my-1' : 'border-r21-night/15 bg-white'}`}>
                <p className="text-[15px] font-semibold leading-snug">{o.name}</p>
                <p className="mt-1 text-[14px] text-r21-muted">{o.dates}</p>
                <p className="r21-h mt-3 text-[34px] leading-none text-r21-night">{o.amount}</p>
                <p className="mt-2 flex items-start gap-1.5 text-[14px] font-medium">
                  {featured && <Check className="mt-0.5 h-4 w-4 flex-none text-r21-teal" strokeWidth={3} aria-hidden="true" />}
                  <span>{o.note}</span>
                </p>
                <button
                  type="button"
                  data-retreat-buy={o.id}
                  disabled={busy !== null}
                  onClick={() => void buy(o.id)}
                  className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-r21-gold px-4 py-3 text-center text-[16px] font-semibold leading-snug text-r21-deep shadow-[0_10px_30px_-10px_rgba(232,163,61,0.7)] transition-all hover:bg-r21-gold-hover disabled:opacity-70"
                >
                  {busy === o.id ? copy.busy : o.cta}
                </button>
                {failed === o.id && (
                  <div role="alert" className="mt-3 text-[14px] leading-snug">
                    <p>{copy.unavailable}</p>
                    <a href={whatsappHref(RETREAT_BOOK_FALLBACK_MESSAGE[o.id][lang])} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-semibold underline decoration-r21-gold decoration-2 underline-offset-4">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div>
          <p className="mb-4 text-[14px] font-semibold uppercase tracking-wider text-r21-muted">{copy.includedLabel}</p>
          <CheckList items={items} />
        </div>
        <div className="rounded-2xl border border-r21-gold/60 bg-r21-gold/15 p-5">
          <div className="flex items-start gap-3.5">
            <Gift className="mt-1 h-6 w-6 flex-none text-r21-night" aria-hidden="true" />
            <div>
              <h3 className="r21-h text-[19px] sm:text-[21px]">{copy.friendTitle}</h3>
              <p className="mt-1.5 text-r21-muted">{copy.friendText}</p>
            </div>
          </div>
          <OutlineButton href={whatsappHref(REFER_FRIEND_MESSAGE[lang])} icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} className="mt-4 w-full sm:w-auto">
            {copy.friendButton}
          </OutlineButton>
        </div>
      </div>
    </div>
  )
}
