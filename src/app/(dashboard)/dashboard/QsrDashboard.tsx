import { Suspense } from 'react'
import { getAppT } from '@/lib/app-i18n/server'
import { createClient } from '@/lib/supabase/server'
import { getIsPaidUser } from '@/lib/subscription/getIsPaidUser'
import { getCurrentUserProfile } from '@/lib/supabase/getCurrentUserProfile'
import { getPracticeSessions } from '@/lib/exercises/queries/getPracticeSessions'
import { computeDailyStreak, computeTodaysProgress, computeTotalPracticeStats } from '@/lib/exercises/practiceHistory'
import { getProgramProgress } from '@/features/thirty-day-curriculum/programProgress'
import { getCurriculumDayCompletions } from '@/features/thirty-day-curriculum/actions/getCurriculumDayCompletions'
import { streakDays } from '@/features/reminders/reminders'
import { GreetingHeading } from '@/components/dashboard/GreetingHeading'
import { AIMentorSection, AIMentorSkeleton } from '@/components/dashboard/AIMentorSection'
import { AIDocumentTransformerWidget } from '@/components/dashboard/AIDocumentTransformerWidget'
import { DashboardSectionHeader } from '@/components/dashboard/DashboardSectionHeader'
import { DashboardViewToggle } from '@/components/dashboard/DashboardViewToggle'
import { TodayCard } from '@/components/dashboard/TodayCard'
import { OwnBookCard } from '@/components/dashboard/OwnBookCard'
import { getQuantumDocumentHistory } from '@/features/quantum-document-transformer/actions/getQuantumDocumentHistory'
import { ParentFeedbackPrompt } from '@/features/school-dashboard/components/ParentFeedbackPrompt'
import { ParentDashboard } from '@/features/parent-dashboard/components/ParentDashboard'
import { features } from '@/config/site.config'
import { NextClassCard } from '@/features/live-classes/components/NextClassCard'
import { ReviewDueCard } from '@/features/memory-studio/components/ReviewDueCard'
import { DailyRsvpProgressCard } from '@/features/daily-rsvp/components/DailyRsvpProgressCard'

type QsrDashboardProps = {
  view: 'student' | 'parent'
}

// app.mindurmind.org.in's dashboard: today's practice first, then what is due
// (class, review), the learner's own book, and their progress. The old "Mind
// Score" card was removed (30 Dec 2026): it blended plan progress and streak,
// which is not a measure of anyone's mind.
//
// Elevated Parents Dashboard™ — `view` (from ?view=parent, resolved in
// page.tsx) swaps the whole body for the same real ParentDashboard
// already embedded as a tab on /masterclasses; branching before the
// student-only Promise.all below skips those queries entirely on the
// parent view instead of fetching and discarding them.
export async function QsrDashboard({ view }: QsrDashboardProps): Promise<React.JSX.Element> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return <div />

  if (view === 'parent') {
    return (
      <div className="space-y-4 sm:space-y-6">
        <DashboardViewToggle activeView="parent" />
        <ParentDashboard userId={user.id} />
      </div>
    )
  }

  const [program, labSessions, profile, isPaidUser, recentQuantumDocuments] = await Promise.all([
    getProgramProgress(),
    getPracticeSessions('quantum-speed-reading'),
    getCurrentUserProfile(user.id),
    getIsPaidUser(user.id),
    // Read only while the document tools are switched on.
    features.uploadAndLearn ? getQuantumDocumentHistory() : [],
  ])

  // ── Derived data from Learning Journey Engine ────────────────────────────
  const labStreak = computeDailyStreak(labSessions)
  const labToday = computeTodaysProgress(labSessions)
  const labTotals = computeTotalPracticeStats(labSessions)

  // Days in a row with a finished plan day (India time), from the server's record.
  const programStreak = streakDays((await getCurriculumDayCompletions()).map((c) => ({ day: c.day, completedAt: c.completedAt })), Date.now())

  const studentName = profile?.fullName ?? 'there'
  const { t } = await getAppT()
  const studentFirstName = studentName.trim().split(' ').at(0) ?? t('dashboard.greeting.fallbackName')

  return (
    <div className="glass-premium relative -m-6 space-y-4 p-6 sm:-m-8 sm:space-y-6 sm:p-8">
      <DashboardViewToggle activeView="student" />

      {/* Today's practice comes first: one card, one button (30 Dec 2026). */}
      <GreetingHeading studentName={studentFirstName} />
      <TodayCard nextDay={program.nextDay} completedDays={program.completedDays} currentStreak={programStreak} />

      <div className="[&>*]:max-w-none">
        <NextClassCard />
      </div>
      <ReviewDueCard />
      <OwnBookCard />

      {/* Daily Speed Read: reading speed (WPM) and retention, and the growth since the first. */}
      <Suspense fallback={null}>
        <DailyRsvpProgressCard showPlanLink />
      </Suspense>

      {features.uploadAndLearn && (
        <section aria-labelledby="document-tools-heading">
          <DashboardSectionHeader id="document-tools-heading" eyebrow={t('dashboard.documentStudio.eyebrow')} title="📄 Document Mastery Studio" description={t('dashboard.documentStudio.description')} />
          <div id="upload-document">
            <AIDocumentTransformerWidget isPro={isPaidUser} recentDocuments={recentQuantumDocuments.slice(0, 1)} />
          </div>
        </section>
      )}

      <div className="glass-premium-card p-6 sm:p-8">
        <Suspense fallback={<AIMentorSkeleton />}>
          <AIMentorSection
            studentName={studentName}
            currentStreak={labStreak.currentStreak}
            bestStreak={labStreak.bestStreak}
            completedCount={program.completedDays}
            totalCount={program.totalDays}
            todaySessionCount={labToday.exercisesCompletedToday}
            totalCompletedSessions={labTotals.totalCompletedSessions}
          />
        </Suspense>
      </div>

      {/* Parent NPS — last on the page, a deliberately quiet prompt; renders
          nothing for the common case (no tenant membership) or for staff. */}
      <ParentFeedbackPrompt />
    </div>
  )
}
