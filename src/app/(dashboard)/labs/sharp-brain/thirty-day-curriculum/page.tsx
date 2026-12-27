
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ThirtyDayCurriculumExperience } from '@/features/thirty-day-curriculum/components/ThirtyDayCurriculumExperience'
import { hasQuantumSpeedReadingProAccess } from '@/lib/subscription/hasQuantumSpeedReadingProAccess'
import { getCurriculumDayCompletions } from '@/features/thirty-day-curriculum/actions/getCurriculumDayCompletions'
import { getCurriculumWatermarkText } from '@/features/thirty-day-curriculum/actions/getCurriculumWatermarkText'
import { isCurriculumDayUnlocked } from '@/features/thirty-day-curriculum/curriculumProgress'
import { NextClassCard } from '@/features/live-classes/components/NextClassCard'
import { getNextDayOpensAt } from '@/features/thirty-day-curriculum/actions/paceActions'
import { getSkillProgress } from '@/features/thirty-day-curriculum/actions/getSkillProgress'
import { getIsOwnerPreview } from '@/features/thirty-day-curriculum/ownerPreview'
import { DailyRsvpProgressCard } from '@/features/daily-rsvp/components/DailyRsvpProgressCard'

export const metadata: Metadata = {
  title: 'Quantum Speed Reading 30-Day Program Curriculum — Quantum Speed Reading Lab',
  robots: { index: false, follow: false },
}

// 30-Day Quantum Speed Reading Mastery Curriculum™ — a single route,
// client-state-driven view machine (see ThirtyDayCurriculumExperience's
// own doc comment). Deliberately its own route, no collision with the
// existing 21-Day Journey's `/labs/sharp-brain/journey/[day]`.
//
// 30-Day Masterclass Paywall™ — the real gate resolves here, server-side,
// once per page load, via the same hasQuantumSpeedReadingProAccess() every
// other Pro-gated lab route in this app already uses. isPro is then
// threaded down as a prop — never re-derived client-side.
//
// Server-authoritative completion gate (see the "Pre-Launch Audit Fix
// Pass" task, Phase 4) — completedDays is likewise resolved here,
// server-side, from the real `curriculum_day_completions` table
// (getCurriculumDayCompletions), and threaded down alongside isPro.
// isCurriculumDayUnlocked never reads localStorage for this decision
// anymore — see curriculumProgress.ts's own doc comment on that
// function for why.
//
// Anti-Leak Watermark™ (see getCurriculumWatermarkText.ts's own doc
// comment) — resolved server-side here too, same posture as isPro and
// completedDays: never re-derived client-side, and null for the
// excluded owner account means CurriculumWatermarkOverlay simply isn't
// rendered at all for that one login.
type ThirtyDayCurriculumPageProps = {
  searchParams: Promise<{ view?: string | undefined; day?: string | undefined }>
}

// Chapter & Book also runs inside the 30-day player: its "make the key ideas"
// server action needs room for one AI call plus one retry (see generateChapterMap).
export const maxDuration = 60

export default async function ThirtyDayCurriculumPage({ searchParams }: ThirtyDayCurriculumPageProps): Promise<React.JSX.Element> {
  const [isPro, completions, watermarkText, nextDayOpensAt, skillBars, ownerPreview] = await Promise.all([
    hasQuantumSpeedReadingProAccess(),
    getCurriculumDayCompletions(),
    getCurriculumWatermarkText(),
    getNextDayOpensAt(),
    getSkillProgress(),
    getIsOwnerPreview(),
  ])
  // Owner preview (ownerPreview.ts): every day open, for the founder's demo videos only.
  const unlockAllDays = ownerPreview && isPro
  const initialServerCompletedDays = completions.map((completion) => completion.day)

  // Server check: a day opened by URL (?view=day&day=N) that this learner
  // may not open never renders its content — back to the overview, which
  // shows the enroll offer or "finish the previous day" as appropriate.
  const params = await searchParams
  const requestedDay = params.view === 'day' ? Number(params.day) : null
  if (requestedDay !== null && Number.isInteger(requestedDay) && !unlockAllDays && !isCurriculumDayUnlocked(requestedDay, initialServerCompletedDays, isPro, nextDayOpensAt)) {
    redirect(`/labs/sharp-brain/thirty-day-curriculum?locked=${requestedDay}`)
  }
  return (
    // The plan page's own Today card replaces the reminder banner here; the next live class sits below the plan.
    <>
      <ThirtyDayCurriculumExperience isPro={isPro} unlockAllDays={unlockAllDays} initialServerCompletedDays={initialServerCompletedDays} watermarkText={watermarkText} initialNextDayOpensAt={nextDayOpensAt} initialSkillBars={skillBars} />
      {requestedDay === null && (
        <div className="mx-auto mt-4 flex w-full max-w-3xl flex-col gap-4">
          <DailyRsvpProgressCard />
          <NextClassCard />
        </div>
      )}
    </>
  )
}
