import { z } from 'zod'

// UTM + ref that travel with every form and every payment (BRIEF v4 §8).
// The browser keeps the latest values it saw (components/v4/Tracking.tsx).
export const ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'] as const
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number]
export type Attribution = { [K in AttributionKey]?: string | undefined }

export const AttributionSchema = z
  .object(Object.fromEntries(ATTRIBUTION_KEYS.map((key) => [key, z.string().trim().max(200).optional()])) as Record<AttributionKey, z.ZodOptional<z.ZodString>>)
  .strict()

export const ATTRIBUTION_STORAGE_KEY = 'mum_v4_attribution'

/** Attribution columns for a v4_* row (empty values left out). */
export type AttributionColumns = { [K in AttributionKey]?: string }

export function attributionColumns(attribution: Attribution): AttributionColumns {
  const out: AttributionColumns = {}
  for (const key of ATTRIBUTION_KEYS) {
    const value = attribution[key]
    if (typeof value === 'string' && value !== '') out[key] = value
  }
  return out
}
