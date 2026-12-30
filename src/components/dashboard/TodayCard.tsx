import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'
import { dayFocus, dayTitle, phaseTitle } from '@/lib/app-i18n/curriculumText'
import { getAppT } from '@/lib/app-i18n/server'
import { getPhaseForDay, TOTAL_CURRICULUM_DAYS } from '@/features/thirty-day-curriculum/curriculumDatabase'
import { KindIcon, WEEK_COLOUR } from '@/features/thirty-day-curriculum/components/dayKindIcon'
import { dayMinutes, dayStepCount } from '@/features/thirty-day-curriculum/skillProgress'

const PLAN_ROUTE = '/labs/sharp-brain/thirty-day-curriculum'

/** The first thing on the dashboard: today's practice and one Start button. All numbers come from the server's record of finished days. */
export async function TodayCard({ nextDay, completedDays, currentStreak }: { nextDay: number | null; completedDays: number; currentStreak: number }): Promise<React.JSX.Element> {
  const { t } = await getAppT()
  const colour = WEEK_COLOUR[getPhaseForDay(nextDay ?? TOTAL_CURRICULUM_DAYS)]
  return (
    <section className="play-card flex flex-col gap-5 overflow-hidden p-5 sm:p-7" aria-labelledby="today-title" data-today={nextDay ?? 'complete'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold" style={{ color: colour }}>
          {nextDay === null ? t('curriculum.overview.today') : phaseTitle(t, getPhaseForDay(nextDay))}
        </span>
        {currentStreak > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/10 px-2.5 py-1 text-sm font-semibold text-orange-700 dark:text-orange-400" data-streak-badge="true">
            <Flame className="size-3.5" aria-hidden="true" />
            {t(currentStreak === 1 ? 'dashboard.streak.one' : 'dashboard.streak.many', { count: currentStreak })}
          </span>
        )}
      </div>

      {nextDay === null ? (
        <h2 id="today-title" className="text-2xl font-bold text-foreground">
          {t('curriculum.overview.allDone')}
        </h2>
      ) : (
        <div className="flex items-start gap-4">
          <KindIcon day={nextDay} />
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground tabular-nums">
              {t('curriculum.overview.dayN', { day: nextDay })} · {t('curriculum.overview.dayMeta', { steps: dayStepCount(nextDay), minutes: dayMinutes(nextDay) })}
            </p>
            <h2 id="today-title" className="mt-0.5 text-2xl leading-tight font-bold break-words text-foreground">
              {dayTitle(t, nextDay)}
            </h2>
            <p className="mt-1 text-base text-muted-foreground">{dayFocus(t, nextDay)}</p>
          </div>
        </div>
      )}

      <Link href={nextDay === null ? PLAN_ROUTE : `${PLAN_ROUTE}?view=day&day=${nextDay}`} className="btn-finish inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-6 text-lg font-bold" data-today-start={nextDay ?? 'plan'}>
        {nextDay === null ? t('dashboard.curriculumCard.openCurriculum') : t('curriculum.overview.start')}
        <ArrowRight className="size-5" aria-hidden="true" />
      </Link>

      <div className="flex items-center gap-3">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_CURRICULUM_DAYS} aria-valuenow={completedDays} aria-label={t('dashboard.curriculumCard.progress')}>
          <div className="h-full rounded-full" style={{ width: `${(completedDays / TOTAL_CURRICULUM_DAYS) * 100}%`, background: colour }} />
        </div>
        <Link href={PLAN_ROUTE} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
          {completedDays}/{TOTAL_CURRICULUM_DAYS} · {t('curriculum.allDays')}
        </Link>
      </div>
    </section>
  )
}
