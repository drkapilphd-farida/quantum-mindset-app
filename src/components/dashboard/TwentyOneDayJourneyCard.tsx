import Link from 'next/link'
import { getAppT } from '@/lib/app-i18n/server'
import { currentProgramPriceLabel } from '@/features/sharp-brain-enrol/server'
import { Check, Flame, FlaskConical, Lock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { programs, SHARP_BRAIN_PRICES } from '@/config/site.config'
import { absoluteUrl } from '@/lib/seo/siteUrl'

// Locked days lead to the Quantum Speed Reading 30-Day Program (the ₹99 Starter
// unlock is closed to new buyers; existing holders already have access).
const PROGRAM_OFFER_HREF = absoluteUrl(`${programs.sharpBrain.url}#enrol`)

type TwentyOneDayJourneyCardProps = {
  isPaidUser: boolean
  // Dev/Test Mode™ — a separate flag from isPaidUser, so an unlocked view
  // here is never mistaken for a real subscription: see
  // isDevUnlockEnabled's own doc comment for what turns this on.
  isDevUnlocked: boolean
  // The next real day to complete (1-21) — getNextJourneyDay(sessionCount)
  // from streakMotivation.ts, the same value StreakReminderBanner's own
  // "Day N is waiting for you" CTA already used.
  currentDay: number
  // Streak Counter Mechanism™ — the same real, Supabase-backed
  // computeDailyQuantumStreak(dailyQuantumSessionHistory) already used
  // inside QuantumJourneySession's own pre-session briefing and
  // completion screens (real completed-session dates vs. today, never a
  // separate/local streak that could drift from that one). This is just
  // the first *persistent* surface for it — visible any time the
  // dashboard is open, not only mid-session.
  currentStreak: number
}

const TOTAL_DAYS = 21

// 21-Day Journey Paywall™ — a fixed free window, not tied to progress:
// Days 1-7 (the full first week) are free for every user; Day 8 onward
// requires Pro, even if it's the learner's own "next" day. Mirrors the
// exact same FREE_JOURNEY_DAYS threshold enforced server-side in
// journey/[day]/page.tsx — this component's own lock styling is a UI
// convenience matching that real boundary, not a separate rule of its
// own that could drift out of sync.
const FREE_JOURNEY_DAYS = 7

function journeyDayHref(day: number): string {
  return `/labs/sharp-brain/journey/${day}`
}

// Quantum Mindset & Habit Builder™ — every day (1-21) launches
// the real QuantumJourneySession (see src/features/quantum-journey/), a
// guided 4-level session chaining a real Reading Intelligence, Intuition
// Development, Right Brain Activation, and Visualisation exercise (which
// exact exercises per day is QuantumJourneySession's own, real, deterministic
// day-parity rotation — never fabricated). Locked days (Day 8+ without
// Starter access) link to the Quantum Speed Reading 30-Day Program page in a new tab.
export async function TwentyOneDayJourneyCard({
  isPaidUser,
  isDevUnlocked,
  currentDay,
  currentStreak,
}: TwentyOneDayJourneyCardProps): Promise<React.JSX.Element> {
  const { t } = await getAppT()
  const otherDays = Array.from({ length: TOTAL_DAYS }, (_, i) => i + 1).filter((day) => day !== currentDay)
  const hasProAccess = isPaidUser || isDevUnlocked
  const isDayUnlocked = (day: number): boolean => day <= FREE_JOURNEY_DAYS || hasProAccess
  const isReplay = currentDay > 1
  const isCurrentDayUnlocked = isDayUnlocked(currentDay)

  return (
    <div className="glass-premium-card glass-premium-lift glass-tier-masterclass p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex w-fit items-center rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-400">
            Tier 2 · Structured Program
          </span>
          <h2 className="mt-2 font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
            {programs.focusStarter.appName}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {currentStreak > 0 && (
            <Badge variant="secondary" className="gap-1 border-orange-500/20 bg-orange-500/10 text-orange-700 dark:text-orange-400">
              <Flame className="size-2.5" aria-hidden="true" />
              {t(currentStreak === 1 ? 'dashboard.streak.one' : 'dashboard.streak.many', { count: currentStreak })}
            </Badge>
          )}
          {!hasProAccess && (
            <Badge variant="secondary" className="gap-1">
              <Lock className="size-2.5" aria-hidden="true" />
              Free through Day {FREE_JOURNEY_DAYS} — continue in the {programs.sharpBrain.name}
            </Badge>
          )}
          {isDevUnlocked && !isPaidUser && (
            <Badge variant="outline" className="gap-1 border-warning/30 text-warning">
              <FlaskConical className="size-2.5" aria-hidden="true" />
              Dev Unlock — all days open for testing
            </Badge>
          )}
        </div>
      </div>

      {isCurrentDayUnlocked ? (
        <Link
          href={journeyDayHref(currentDay)}
          className="mt-4 flex items-center gap-4 rounded-xl border border-indigo-500/15 bg-indigo-500/[0.02] p-4 transition-colors hover:bg-indigo-500/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-indigo-500 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20">
            {currentDay}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">Day {currentDay}</p>
            <p className="truncate text-xs text-slate-700 dark:text-slate-300">{t('dashboard.journeyCard.skills')}</p>
          </div>
          <span className="shrink-0 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:from-indigo-500 hover:to-indigo-400 active:scale-95">
            {isReplay ? t('dashboard.journeyCard.continue') : t('dashboard.journeyCard.begin')}
          </span>
        </Link>
      ) : (
        <a
          href={PROGRAM_OFFER_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center gap-4 rounded-xl border border-dashed bg-muted/30 p-4 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted-foreground/20 text-sm font-semibold text-muted-foreground">
            <Lock className="size-3.5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">Day {currentDay}</p>
            <p className="truncate text-xs text-slate-700 dark:text-slate-300">
              Part of the {programs.sharpBrain.name} · Live {currentProgramPriceLabel()} · Self-paced ₹{SHARP_BRAIN_PRICES.selfPacedInr.toLocaleString('en-IN')}
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:from-indigo-500 hover:to-indigo-400 active:scale-95">
            See the program →
          </span>
        </a>
      )}

      <div className="mt-4 grid grid-cols-10 gap-2 sm:grid-cols-10">
        {otherDays.map((day) => {
          const unlocked = isDayUnlocked(day)
          const isCompleted = unlocked && day < currentDay

          if (isCompleted) {
            return (
              <Link
                key={day}
                href={journeyDayHref(day)}
                aria-label={t('dashboard.journeyCard.dayCompleted', { day })}
                className="flex aspect-square flex-col items-center justify-center gap-0.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-[11px] font-semibold text-emerald-600 shadow-[0_0_8px_-3px_rgba(16,185,129,0.5)] transition-colors duration-200 hover:bg-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:text-emerald-400"
              >
                <Check className="size-2.5" aria-hidden="true" />
              </Link>
            )
          }

          return unlocked ? (
            <Link
              key={day}
              href={journeyDayHref(day)}
              aria-label={t('dashboard.journeyCard.dayUnlocked', { day })}
              className="flex aspect-square flex-col items-center justify-center gap-0.5 rounded-lg border border-slate-200/80 bg-foreground/[0.02] text-[11px] font-medium text-muted-foreground transition-colors hover:border-indigo-500/30 hover:bg-indigo-500/[0.05] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-slate-800/80"
            >
              {day}
            </Link>
          ) : (
            // Locked days link to the Quantum Speed Reading program page, not dead
            // <div>s. Opened in a new tab so the dashboard stays put.
            <a
              key={day}
              href={PROGRAM_OFFER_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('dashboard.journeyCard.dayLocked', { day, program: programs.sharpBrain.name })}
              className="flex aspect-square flex-col items-center justify-center gap-0.5 rounded-lg border border-slate-200/60 bg-muted/40 text-[11px] font-medium text-muted-foreground/50 transition-colors hover:bg-muted/60 hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:border-slate-800/60"
            >
              <Lock className="size-2.5" aria-hidden="true" />
              {day}
            </a>
          )
        })}
      </div>
    </div>
  )
}
