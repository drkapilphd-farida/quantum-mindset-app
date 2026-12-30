import { NextResponse, type NextRequest } from 'next/server'
import { PAGE_LANG_HEADER, pageLangForPath } from '@/lib/pageLang'
import { retiredPageRedirect } from '@/config/retiredPages'
import { prebuiltCopyRedirect, prebuiltRewritePath } from '@/config/prebuiltLangPages'
import { updateSession } from '@/lib/supabase/middleware'
import { APP_DOMAIN_HEADER, resolveAppDomain, isAppSubdomain, type AppDomain } from '@/lib/domains/appDomain'
import { SITE_URL } from '@/lib/seo/siteUrl'
import { apexToWwwTarget } from '@/lib/seo/wwwRedirect'
import { ACTIVE_SESSION_COOKIE, ACTIVE_SESSION_COOKIE_MAX_AGE_SECONDS, resolveActiveSession } from '@/lib/activeSessions/activeSessionGate'
import { DEVICE_CHECK_COOKIE, DEVICE_CHECK_INTERVAL_MS, deviceCheckIsFresh, makeDeviceCheckStamp } from '@/lib/activeSessions/deviceCheckStamp'

const PROTECTED_PATHS = ['/dashboard', '/labs', '/practice', '/progress', '/memory-studio', '/settings', '/admin', '/preview', '/parent-dashboard', '/school-admin', '/partner-admin']
const AUTH_PATHS = ['/login', '/signup']
const WEBSITE_ONLY_PATHS = ['/telepathy-workshop', '/telepathy-workshop/booked']

// Domain Split™ — checked independently of PROTECTED_PATHS/auth state,
// since /unified-session-preview is intentionally login-optional
// today (anonymous visitors already degrade gracefully there). Ordered
// most-specific-first: /labs/sharp-brain/journey must be
// checked before the broader /labs/sharp-brain catch-all.
const DOMAIN_ROUTES: { prefix: string; domain: AppDomain }[] = [
  // habit-only
  { prefix: '/labs/sharp-brain/journey', domain: 'habit' },
  { prefix: '/unified-session-preview', domain: 'habit' },
  // app-only
  { prefix: '/preview', domain: 'app' },
  { prefix: '/parent-dashboard', domain: 'app' },
  { prefix: '/progress', domain: 'app' },
  { prefix: '/memory-studio', domain: 'app' },
  { prefix: '/library', domain: 'app' },
  { prefix: '/masterclasses', domain: 'app' },
  { prefix: '/document-studio', domain: 'app' },
  { prefix: '/labs/visual-intelligence', domain: 'app' },
  { prefix: '/labs/flip-reading', domain: 'app' },
  { prefix: '/labs/sharp-brain', domain: 'app' }, // catch-all, checked last
]

function domainGuardRedirect(appDomain: AppDomain, pathname: string, request: NextRequest): NextResponse | null {
  const match = DOMAIN_ROUTES.find((route) => pathname.startsWith(route.prefix))
  if (match && match.domain !== appDomain) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }
  return null
}

// Dedicated portal logins — school admins/franchise partners never touch
// the shared /login page. Both sit under an otherwise-protected prefix
// (/school-admin, /partner-admin), so they're carved out of the
// protected-prefix check below, and unauthenticated-vs-protected-path
// resolution is routed to the RIGHT login page, not the generic one.
const PORTAL_LOGIN_PATHS = ['/school-admin/login', '/partner-admin/login']

function loginPathFor(pathname: string): string {
  if (pathname.startsWith('/school-admin')) return '/school-admin/login'
  if (pathname.startsWith('/partner-admin')) return '/partner-admin/login'
  return '/login'
}

function portalHomeFor(pathname: string): string {
  return pathname.startsWith('/partner-admin') ? '/partner-admin' : '/school-admin'
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const { pathname } = request.nextUrl
  // Date-retired pages (src/config/retiredPages.ts) — permanent redirect once past their date.
  const retiredTo = retiredPageRedirect(pathname)
  if (retiredTo !== null) {
    return NextResponse.redirect(new URL(retiredTo, request.url), 301)
  }
  // Behind Vercel's edge network (or any reverse proxy), the `Host`
  // header on the request the middleware actually sees can be the
  // proxy's own internal routing host, not what the visitor typed —
  // `x-forwarded-host` preserves the original public-facing host.
  // Mirrors the exact same fallback appDomain.ts's own getRequestOrigin()
  // already uses, for the same reason.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  const appDomain = resolveAppDomain(host)

  // The bare domain (no www) is the same site twice for Google: send it to www with a permanent redirect.
  const wwwTarget = apexToWwwTarget(host, pathname, request.nextUrl.search)
  if (wwwTarget !== null) return NextResponse.redirect(wwwTarget, 301)

  // Website-only campaign pages: on app.mindurmind.org.in, send them to the
  // same address on www (query string — ?lang, utm_* — kept).
  if (isAppSubdomain(host) && WEBSITE_ONLY_PATHS.includes(pathname)) {
    return NextResponse.redirect(new URL(`${pathname}${request.nextUrl.search}`, SITE_URL), 308)
  }

  // /telepathy-workshop?lang=hi|en (ad links) → its pre-built static copy;
  // the copies' own addresses go back to the ?lang link.
  const telepathyLang = request.nextUrl.searchParams.get('lang')
  if (pathname === '/telepathy-workshop' && (telepathyLang === 'hi' || telepathyLang === 'en')) {
    return NextResponse.rewrite(new URL(`/telepathy-workshop/${telepathyLang}${request.nextUrl.search}`, request.url))
  }
  const telepathyCopyPath = /^\/telepathy-workshop\/(en|hi)\/?$/.exec(pathname)
  if (telepathyCopyPath !== null) {
    const target = new URL('/telepathy-workshop', request.url)
    target.search = request.nextUrl.search
    target.searchParams.set('lang', telepathyCopyPath[1] ?? 'en')
    return NextResponse.redirect(target, 308)
  }

  // Personal Sessions pages (hub, 15 programs, Clarity Session): served from
  // their pre-built English/Hindi copies — no server render, no session
  // lookup (these pages are public and read no login).
  const prebuiltCopy = prebuiltCopyRedirect(pathname)
  if (prebuiltCopy !== null) {
    const target = new URL(prebuiltCopy.path, request.url)
    target.search = request.nextUrl.search
    if (prebuiltCopy.lang === 'hi') target.searchParams.set('lang', 'hi')
    else target.searchParams.delete('lang')
    return NextResponse.redirect(target, 308)
  }
  const prebuiltPath = prebuiltRewritePath(pathname, request.nextUrl.searchParams.get('lang'))
  if (prebuiltPath !== null) {
    return NextResponse.rewrite(new URL(`${prebuiltPath}${request.nextUrl.search}`, request.url))
  }

  const { response: sessionResponse, user, supabase } = await updateSession(request)

  const isPortalLoginPage = PORTAL_LOGIN_PATHS.includes(pathname)
  const isProtected = !isPortalLoginPage && PROTECTED_PATHS.some((path) => pathname.startsWith(path))
  const isAuthPage = AUTH_PATHS.some((path) => pathname.startsWith(path))

  if (isProtected && !user) {
    const loginUrl = new URL(loginPathFor(pathname), request.url)
    loginUrl.searchParams.set('next', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Single-Device Login Enforcement™ (see the "Pre-Launch Audit Fix
  // Pass" task, Phase 7) — scoped to protected paths only (real app
  // usage), not marketing pages or webhook routes, to keep this extra
  // per-request database round-trip where it actually matters. See
  // activeSessionGate.ts for the full allow/claim/confirm/force-logout
  // decision this drives.
  // Speed fix 2: a device check that passed in the last 3 minutes (signed
  // cookie, bound to this learner and device session) is trusted without
  // another database round-trip.
  const deviceCheckedRecently =
    isProtected && user !== null && (await deviceCheckIsFresh(request.cookies.get(DEVICE_CHECK_COOKIE)?.value, user.id, request.cookies.get(ACTIVE_SESSION_COOKIE)?.value ?? null, Date.now()))
  if (isProtected && user && !deviceCheckedRecently) {
    const cookieSessionId = request.cookies.get(ACTIVE_SESSION_COOKIE)?.value ?? null
    const { action, newSessionId } = await resolveActiveSession({
      supabase,
      userId: user.id,
      cookieSessionId,
      userAgent: request.headers.get('user-agent'),
    })

    if (action === 'force_logout') {
      await supabase.auth.signOut()
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('message', 'device-logout')
      const logoutResponse = NextResponse.redirect(loginUrl)
      sessionResponse.cookies.getAll().forEach((cookie) => logoutResponse.cookies.set(cookie))
      logoutResponse.cookies.delete(ACTIVE_SESSION_COOKIE)
      logoutResponse.cookies.delete(DEVICE_CHECK_COOKIE)
      return logoutResponse
    }

    if (action === 'confirm_required') {
      const conflictUrl = new URL('/device-conflict', request.url)
      conflictUrl.searchParams.set('next', pathname)
      const conflictResponse = NextResponse.redirect(conflictUrl)
      sessionResponse.cookies.getAll().forEach((cookie) => conflictResponse.cookies.set(cookie))
      conflictResponse.cookies.delete(DEVICE_CHECK_COOKIE)
      return conflictResponse
    }

    if (action === 'claim' && newSessionId) {
      sessionResponse.cookies.set(ACTIVE_SESSION_COOKIE, newSessionId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: ACTIVE_SESSION_COOKIE_MAX_AGE_SECONDS,
      })
    }

    // The check passed: trust it for the next few minutes.
    const checkedSessionId = action === 'claim' && newSessionId ? newSessionId : action === 'allow' ? cookieSessionId : null
    if (checkedSessionId) {
      const stamp = await makeDeviceCheckStamp(user.id, checkedSessionId, Date.now())
      if (stamp) {
        sessionResponse.cookies.set(DEVICE_CHECK_COOKIE, stamp, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: Math.floor(DEVICE_CHECK_INTERVAL_MS / 1000),
        })
      }
    }
  }

  if (isAuthPage && user) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Already signed in and revisiting a dedicated login page — bounce into
  // the portal itself; its own layout re-verifies the real role/tenant
  // type and redirects again if it doesn't actually match.
  if (isPortalLoginPage && user) {
    return NextResponse.redirect(new URL(portalHomeFor(pathname), request.url))
  }

  // Habit Landing Redirect™ — habit.mindurmind.org.in has no marketing
  // homepage of its own; (marketing)/page.tsx (the shared root route) is
  // app.mindurmind.org.in's flagship Dr. Kapil Dev Sharma / 30-Day
  // Masterclass homepage, the wrong positioning entirely for this domain.
  // Send the root straight to the domain-branched Choose Learning
  // Method™ front door instead, which already renders the single 21-Day
  // Habit Journey card for 'habit' (see ChooseLearningMethodExperience.tsx)
  // — for signed-in AND signed-out visitors alike, same as app.* itself
  // never force-redirects a signed-in visitor away from its own root.
  if (appDomain === 'habit' && pathname === '/') {
    return NextResponse.redirect(new URL('/welcome/choose-method', request.url))
  }

  // App Subdomain Entry Redirect™ — resolveAppDomain()'s 'app' bucket
  // deliberately also covers the bare root/apex marketing domain (plain
  // `mindurmind.org.in`, `www.`), local dev, and preview deployments —
  // correct and unchanged for dashboard-content purposes (see
  // appDomain.ts's own comment), but wrong for THIS decision: the real
  // app.mindurmind.org.in subdomain is the actual product, not the
  // marketing site, so its root must never fall through to
  // (marketing)/page.tsx the way the apex domain intentionally still
  // does. isAppSubdomain() checks the literal host label, independently
  // of appDomain, specifically so this redirect can't accidentally fire
  // for the apex/preview/localhost cases that should keep seeing the
  // marketing homepage. Same destination and same signed-in-or-not
  // posture as the habit redirect just above — ChooseLearningMethodExperience
  // is already the universal, domain-branched front door for both.
  if (isAppSubdomain(host) && pathname === '/') {
    return NextResponse.redirect(new URL('/welcome/choose-method', request.url))
  }

  const domainRedirect = domainGuardRedirect(appDomain, pathname, request)
  if (domainRedirect) return domainRedirect

  // Forward the resolved domain to Server Components via `headers()` —
  // the officially documented pattern is cloning into a new Headers
  // instance and passing it to NextResponse.next({ request: { headers } }),
  // never mutating `request.headers` in place (undocumented behavior we
  // don't want this to depend on). Since this builds a NEW response
  // rather than reusing `sessionResponse`, updateSession's refreshed
  // Supabase auth cookies (the only thing it ever sets on its own
  // response — see lib/supabase/middleware.ts) are copied across
  // explicitly so a session refresh here is never silently dropped.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set(APP_DOMAIN_HEADER, appDomain)
  requestHeaders.set(PAGE_LANG_HEADER, pageLangForPath(pathname))
  const finalResponse = NextResponse.next({ request: { headers: requestHeaders } })
  sessionResponse.cookies.getAll().forEach((cookie) => finalResponse.cookies.set(cookie))

  return finalResponse
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|mind-kundali/|flip-reading/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
