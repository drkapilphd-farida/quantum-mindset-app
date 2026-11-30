// Which v4 product a Razorpay payment is, from its amount in paise (BRIEF v4
// §3/§8). Amounts not listed here belong to other products on the same
// Razorpay account and are ignored by the v4 webhook.
export type V4Product = { name: string; value: number }

export const V4_PRODUCTS_BY_PAISE: Readonly<Record<number, V4Product>> = {
  99900: { name: 'Intuition Lab', value: 999 },
  50000: { name: 'Intuition Lab (part 1 of 2)', value: 500 },
  49900: { name: 'Intuition Lab (part 2 of 2)', value: 499 },
  399900: { name: '21-day Retreat — Week 1', value: 3999 },
  699900: { name: '21-day Retreat — Two weeks', value: 6999 },
  999900: { name: '21-day Retreat — Full 21 days', value: 9999 },
  249900: { name: '21-day Retreat — Week 1 (graduate)', value: 2499 },
}

export function v4ProductForPaise(amountPaise: number): V4Product | null {
  return V4_PRODUCTS_BY_PAISE[amountPaise] ?? null
}

/** Amounts no other product on the account uses — enough on their own. */
const V4_ONLY_PAISE = new Set([50000, 699900, 999900, 249900])

/** Words in a Razorpay Payment Page title / notes that mark it as a v4 page. */
// The owner's ₹999 page is titled "Intuition, Telepathy & Heart-Brain…" (v7).
const V4_PAGE_WORDS = [/intuition\s*lab/i, /intuition,?\s*telepathy/i, /21[\s-]*day/i, /retreat[\s-]*21/i]

/**
 * The v4 product for a captured payment, or null when it is not a v4 sale.
 * ₹499 / ₹999 / ₹3,999 are also prices of other products on this Razorpay
 * account, so for those the Payment Page's text must name the program.
 */
export function v4ProductForPayment(amountPaise: number, texts: readonly string[]): V4Product | null {
  const product = v4ProductForPaise(amountPaise)
  if (product === null) return null
  if (V4_ONLY_PAISE.has(amountPaise)) return product
  return texts.some((text) => V4_PAGE_WORDS.some((word) => word.test(text))) ? product : null
}
