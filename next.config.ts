import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { NextConfig } from 'next'
import { withSentryConfig } from '@sentry/nextjs/config'
import { LEGACY_REDIRECTS } from './src/config/legacyRedirects'

// The Supabase project origin is read from the same env var the client
// SDK itself uses, so the CSP always matches whichever project a given
// deploy is actually wired to — never a hardcoded project ref that would
// silently go stale after a project change. Falls back to a same-origin-
// only policy (breaks nothing further than "no Supabase project
// configured" already would) if the var is ever unset at build time.
function supabaseOrigin(): string | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (url === undefined || url === '') return null
  try {
    return new URL(url).origin
  } catch {
    return null
  }
}

// Content-Security-Policy — the one header this app didn't have.
// script-src/style-src keep 'unsafe-inline' rather than the stricter
// nonce-based pattern: a nonce has to be generated per-request in
// middleware.ts and threaded through, which is a cross-cutting change to
// a file with real, already-tested auth/redirect logic — out of scope
// for "update next.config.ts," and not worth the regression risk on an
// app this size without being asked for it specifically. Every other
// directive here IS strict: no third-party script/frame/object
// injection, connect-src pinned to real known origins only, no
// framing by another site. object-src/base-uri/form-action close off
// the classic CSP-bypass corners that 'unsafe-inline' alone doesn't
// protect against.
//
// Razorpay: no script is loaded client-side today (Subscribe buttons are
// plain <a> links to Razorpay's own hosted checkout — a full-page
// navigation needs no CSP allowance at all). The checkout.razorpay.com /
// api.razorpay.com / lumberjack.razorpay.com entries below are Razorpay's
// own documented requirements for their embeddable Checkout.js widget,
// added proactively so adopting that widget later doesn't require
// another CSP change.
//
// YouTube: the /reviews success-stories page embeds the real Success
// Stories playlist via youtube-nocookie.com's videoseries iframe — the
// privacy-enhanced embed domain YouTube itself documents for sites that
// don't want the embed to set cookies before playback starts.
//
// worker-src: needed for the Static Shell Cache service worker
// (public/sw.js, registered by ServiceWorkerRegistration.tsx) — some
// browsers don't fall back to default-src for worker registration, so
// this needs to be explicit rather than assumed.
//
// Google Analytics 4: same proactive-allowance pattern as Razorpay's
// Checkout.js entries above — GoogleAnalytics.tsx only injects the
// gtag.js <script> when NEXT_PUBLIC_GA_MEASUREMENT_ID is actually set,
// but the CSP is build-time static, so the allowance is unconditional
// here rather than keyed off the env var. Harmless when GA is unused:
// nothing on these domains loads unless the script tag itself renders.
// googletagmanager.com serves gtag.js; google-analytics.com (and its
// region-sharded 'analytics.google.com') is where gtag.js sends hits.
function buildContentSecurityPolicy(): string {
  const isDev = process.env.NODE_ENV !== 'production'
  const supabase = supabaseOrigin()

  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    // 'unsafe-eval' only in dev — Next.js's dev-mode HMR/source-map
    // pipeline needs it; the production bundle does not.
    'script-src': [
      "'self'",
      "'unsafe-inline'",
      ...(isDev ? ["'unsafe-eval'"] : []),
      'https://checkout.razorpay.com',
      'https://www.googletagmanager.com',
      'https://connect.facebook.net',
      // Page videos (one-tap play): the YouTube IFrame Player API, loaded only after a tap.
      'https://www.youtube.com',
    ],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': [
      "'self'",
      'data:',
      'blob:',
      'https://www.facebook.com',
      'https://*.google-analytics.com',
      'https://www.googletagmanager.com',
      ...(supabase ? [supabase] : []),
    ],
    'font-src': ["'self'", 'data:'],
    // Guided-voice MP3s from the public "guided-audio" bucket (Memory
    // Palace), plus the silent data: clip that unlocks audio on iPhone.
    // Without this, media falls back to default-src 'self' and is blocked.
    'media-src': ["'self'", 'data:', 'blob:', ...(supabase ? [supabase] : [])],
    // Sentry ingest — both regional endpoints allowed proactively (same
    // "allow before it's wired up" posture as the Razorpay/GA entries
    // above); harmless when NEXT_PUBLIC_SENTRY_DSN is unset since no
    // request to either domain is ever made without it.
    'connect-src': [
      "'self'",
      ...(supabase ? [supabase, supabase.replace('https://', 'wss://')] : []),
      'https://api.razorpay.com',
      'https://lumberjack.razorpay.com',
      // GA4 sends hits to regional hosts (region1.google-analytics.com …).
      'https://*.google-analytics.com',
      'https://*.analytics.google.com',
      'https://www.googletagmanager.com',
      'https://*.ingest.sentry.io',
      'https://*.ingest.us.sentry.io',
      'https://*.ingest.de.sentry.io',
      // Executive Brain Performance Workshop — Meta Pixel's own event
      // endpoint, plus the two most likely providers for the corporate
      // enquiry form's configurable endpoint (executiveBrainWorkshopConfig.ts's
      // corporateFormEndpoint). A different provider's domain needs adding
      // here too if one is used instead.
      'https://www.facebook.com',
      'https://formspree.io',
      'https://script.google.com',
    ],
    'frame-src': [
      "'self'",
      'https://api.razorpay.com',
      'https://checkout.razorpay.com',
      'https://www.youtube-nocookie.com',
      // Clarity Session booking calendar (/clarity-session/booked, owner's conversion brief).
      'https://cal.com',
      'https://app.cal.com',
      // Executive Brain Performance Workshop — the venue Google Maps embed.
      'https://www.google.com',
    ],
    'worker-src': ["'self'"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
  }

  return Object.entries(directives)
    .map(([directive, sources]) => `${directive} ${sources.join(' ')}`)
    .join('; ')
}

// Production URL guard — canonical/og:url/og:image/sitemap/robots/JSON-LD
// and the Stripe success/cancel URLs all read the hardcoded SITE_URL
// constant (src/lib/seo/siteUrl.ts) now, so nothing falls back to
// localhost any more. This check exists so the misconfiguration that
// caused the original bug (Vercel's NEXT_PUBLIC_APP_URL set to
// "http://localhost:3000") fails the production build loudly instead of
// sitting there unnoticed. Scoped to VERCEL_ENV === 'production' so local
// `next build` and preview deploys are unaffected.
function assertProductionAppUrl(): void {
  if (process.env.VERCEL_ENV !== 'production') return
  const appUrl = process.env.NEXT_PUBLIC_APP_URL
  if (appUrl === undefined || appUrl === '' || appUrl.includes('localhost') || appUrl.includes('127.0.0.1')) {
    throw new Error(
      `NEXT_PUBLIC_APP_URL is "${appUrl ?? '(unset)'}" in a production build — set it to https://www.mindurmind.org.in in Vercel → Project → Settings → Environment Variables (Production).`,
    )
  }
}

assertProductionAppUrl()

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: buildContentSecurityPolicy() },
]

// Personal Sessions images (owner's images brief, Nov 2026): the owner drops
// hero-<program-slug>.jpg and me-recording.jpg into this folder. Which files
// exist is read at build time, so a slot is shown only once its image is
// there — never an empty box.
function personalSessionImages(): string {
  try {
    return readdirSync(join(process.cwd(), 'public/images/personal-sessions'))
      .filter((file) => file.endsWith('.jpg'))
      .join(',')
  } catch {
    return ''
  }
}

const nextConfig: NextConfig = {
  // Google Cloud Run build (Dockerfile sets STANDALONE=1): a self-contained
  // server.js. Vercel builds leave this unset and are unchanged.
  ...(process.env.STANDALONE === '1' ? { output: 'standalone' as const } : {}),

  // Content TODO markers (src/components/site/SiteTodo.tsx) render on
  // local and preview builds so missing content is visible during review,
  // and never on the production deployment.
  env: {
    NEXT_PUBLIC_SHOW_CONTENT_TODOS: process.env.VERCEL_ENV === 'production' ? 'false' : 'true',
    NEXT_PUBLIC_PERSONAL_SESSION_IMAGES: personalSessionImages(),
  },

  // pdfjs-dist (PDF text extraction, src/core/universal-learning-engine/
  // extraction/extractors/extractPDF.ts) optionally loads @napi-rs/canvas
  // at runtime — a native binary — as its Node.js polyfill source for
  // DOMMatrix/Path2D/ImageData (see node_modules/pdfjs-dist/legacy/build/
  // pdf.mjs's own `require("@napi-rs/canvas")` inside a try/catch). Left
  // to webpack's default bundling, that dynamic require of a native
  // module is exactly the pattern Vercel's serverless build can silently
  // fail to trace/include — present in local node_modules, missing from
  // the deployed function, producing "ReferenceError: DOMMatrix is not
  // defined" only in production. `serverExternalPackages` is Next.js's
  // documented fix for native-binary/Node-API dependencies: it opts these
  // packages out of webpack bundling entirely (real `require()` against
  // node_modules at runtime instead), which is what lets Vercel's own
  // file-tracing correctly find and include the native binary.
  // Speed fix 4 (8 Oct 2026): the main pages are pre-loaded in the background
  // (PrefetchMainPages). A pre-loaded page is reused for at most 30 s (the
  // minimum; default 5 min), and completing a day clears it at once
  // (router.refresh), so a learner never sees an out-of-date plan or banner.
  experimental: { staleTimes: { static: 30 } },
  serverExternalPackages: ['pdfjs-dist', '@napi-rs/canvas'],

  // Belt-and-suspenders alongside serverExternalPackages above:
  // serverExternalPackages controls webpack bundling behavior, but
  // Vercel's separate file-tracing step (deciding which node_modules
  // files actually ship with the deployed function) can still miss a
  // native `.node` binary reached only through a dynamic `require()` a
  // few layers down (pdfjs-dist → @napi-rs/canvas). This forces it in
  // explicitly for the one route that needs it, rather than trusting
  // tracing heuristics for a dependency this deep.
  outputFileTracingIncludes: {
    '/api/quantum-documents/transform': ['./node_modules/@napi-rs/canvas*/**/*'],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
      // Mind Kundali's birth place list and fonts: large and rarely changed, so a phone keeps them for a week.
      {
        source: '/mind-kundali/:folder(p|fonts)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }],
      },
    ]
  },

  // Old addresses → their current pages (src/config/legacyRedirects.ts).
  async redirects() {
    return [
      ...LEGACY_REDIRECTS,
    ]
  },

  // Type-check and lint run in GitHub Actions (.github/workflows/ci.yml), not
  // in the Vercel build: with a restored build cache that step sometimes ran
  // the 8 GB build machine out of memory and was killed (Oct 2026).
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      // YouTube thumbnails for /telepathy-workshop's video reviews — fetched
      // by the image optimizer and served from our own domain, so the
      // page's img-src CSP stays unchanged.
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
        pathname: '/vi/**',
      },
      // Shorts use YouTube's mid-video frame (img.youtube.com/vi/<id>/hq2.jpg),
      // owner's conversion brief — no other topic's title painted on it.
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/vi/**',
      },
    ],
  },

  // @supabase/supabase-js reads process.version for internal version detection.
  // Defining it as an empty string in Edge Runtime builds eliminates the non-fatal
  // "Node.js API used in Edge Runtime" warning without affecting functionality.
  webpack(config, { nextRuntime, webpack }) {
    if (nextRuntime === 'edge') {
      config.plugins = [
        ...(config.plugins ?? []),
        new webpack.DefinePlugin({ 'process.version': JSON.stringify('') }),
      ]
    }
    return config
  },
}

// withSentryConfig wraps the build (source map upload, request-tracing
// instrumentation) — safe to apply unconditionally even with no
// SENTRY_AUTH_TOKEN/org/project configured yet: the wizard-managed
// pieces that need those (source map upload) just skip themselves with
// a console notice at build time, per Sentry's own documented behavior;
// nothing here fails the build. Wrapped in the module's own try/catch-
// free "config as function" form (options object as the 2nd arg) is the
// standard, minimal manual-setup shape — no need for the interactive
// wizard's extra generated boilerplate (tunnelRoute, widenClientFileUpload,
// etc.) for a lightweight first pass.
export default withSentryConfig(nextConfig, {
  // Silences the wizard-style "please log in" build banner when these
  // aren't set — expected until a real Sentry org/project exists.
  silent: true,
  webpack: {
    treeshake: { removeDebugLogging: true },
  },
})
