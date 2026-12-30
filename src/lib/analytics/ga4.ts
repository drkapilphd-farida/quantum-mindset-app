import { analytics } from '@/config/site.config'

// Google Analytics 4 — marketing/conversion tracking for the public
// landing pages (QSR, Retreat, homepage). Deliberately separate from
// track.ts's `trackEvent` (Sprint 1's internal product-analytics log,
// typed to in-app learning events and backed by the app logger, not
// GA4) — different destination, different event vocabulary, no shared
// call sites.
// From site.config.ts `analytics` — empty means GA4 is not loaded at all.
export const GA_MEASUREMENT_ID = analytics.ga4MeasurementId

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

// Marketing conversion events this session wires up: WhatsApp inquiry
// clicks and Razorpay checkout button clicks, across both landing
// pages, plus a video-engagement event for the Residential Retreats
// page's "watch more" playlist link (not itself a conversion, but a
// meaningful engagement signal distinct from a WhatsApp/checkout click),
// and a Classplus checkout-click event for the Overthinking Mastery
// Course page (external checkout, same conversion intent as
// razorpay_checkout_click but a different provider — kept distinct so
// GA4 reports can tell the two apart). Extend this union, not ad-hoc
// string literals, so every call site stays typo-proof and greppable.
export type GaEventName =
  | 'whatsapp_click'
  // Mind Kundali: a tap on its band, then started → number form opened → number sent.
  | 'mind_kundali_click'
  | 'mind_kundali_cta_click'
  | 'mind_kundali_form_open'
  | 'mind_kundali_form_submit'
  | 'qsr_flip_demo'
  | 'razorpay_checkout_click'
  // Quantum Speed Reading "Enrol" buttons that lead to the batch picker (#enrol).
  | 'sharp_brain_enrol_click'
  | 'video_testimonial_click'
  | 'classplus_click'
  | 'signup_cta_click'
  | 'watch_training_click'
  | 'corporate_enquiry_submit'
  // /schools "Book a free pilot" (custom, never generate_lead — founder, 15 Nov 2026).
  | 'school_lead'
  // "Book your seat" button taps (home, menu, sticky bar).
  | 'seat_cta_click'
  // Site-wide conversion events (src/lib/analytics/conversions.ts), mirroring
  // the Meta Pixel standard events ViewContent / InitiateCheckout / Lead.
  | 'view_item'
  | 'begin_checkout'
  | 'generate_lead'
  // Conversion brief (Nov 2026): WhatsApp taps and the paid Clarity Session.
  | 'contact'
  | 'purchase'
  // Page videos (owner, Nov 2026): a tap on a page video's play button.
  | 'VideoPlay'
  // Reading Speed Test funnel (features/reading-speed-test/tracking.ts)
  | 'speed_test_started'
  | 'speed_test_completed'
  | 'speed_test_shared'
  | 'speed_test_boost_played'
  | 'speed_test_whatsapp_submitted'
  | 'speed_test_offer_used'
  | 'speed_test_whatsapp_opened'
  // Reading & Memory Test funnel (features/reading-memory-test/tracking.ts)
  | 'memory_test_started'
  | 'memory_test_step_completed'
  | 'memory_test_result_shown'
  | 'memory_test_bonus_story'
  | 'memory_test_bonus_boost'
  | 'memory_test_lead_submitted'
  | 'memory_test_whatsapp_opened'
  | 'memory_test_shared'
  // Brain Unlock funnel (replaced the Reading & Memory Test, Nov 2026): one GA4 event per step.
  | 'brain_unlock_step'
  // /telepathy-workshop: free-session / review video plays, ₹1,000 seat-booking
  // taps and WhatsApp taps per batch, and thank-you page visits
  | 'telepathy_video_play'
  | 'telepathy_whatsapp_click'
  | 'telepathy_book_seat_click'
  | 'telepathy_booked_visit'

// No-ops when GA isn't configured (NEXT_PUBLIC_GA_MEASUREMENT_ID unset)
// or gtag.js hasn't loaded yet — never throws, since a tracking call
// must never be able to break a conversion-critical CTA click.
//
// Incident fix (see the "Fix CSP eval() Error Breaking Overthinking
// Test Report Reveal" task): that "never throws" promise wasn't
// actually kept — window.gtag(...) itself was called unguarded, so if
// gtag.js's own internals throw (confirmed in production: the site's
// CSP blocks 'unsafe-eval' outside dev — see next.config.ts's own
// comment on why — and Google's gtag.js/GA4 library is known to use
// eval-like patterns internally for some configurations, e.g. certain
// Enhanced Conversions/Consent Mode/Ads-linking features), that
// exception propagated straight out of trackGaEvent into whatever
// synchronous call site invoked it. On the Overthinking Test's lead
// form, that call site sits immediately after the successful save (see
// OverthinkingTestExperience.tsx's onSubmitLead) — an uncaught throw
// there could abort the rest of that function before the full report
// ever rendered, even though the save itself had already succeeded.
// This wraps the one call that can actually throw, not the guard above
// it, so a legitimate GA outage never blocks a real conversion anywhere
// this function is called (QSR, retreats, franchise, the Overthinking
// Test, etc.) — fixing it here, in the shared utility, covers every
// call site at once rather than defensively wrapping each one.
export function trackGaEvent(event: GaEventName, params?: Record<string, string | number>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  try {
    window.gtag('event', event, params)
  } catch {
    // Deliberately silent — a broken/blocked analytics call is never
    // worth surfacing to the user or breaking the flow it's attached to.
  }
}
