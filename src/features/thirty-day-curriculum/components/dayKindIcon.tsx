import { BookOpen, Flag, FolderHeart, Zap, type LucideIcon } from 'lucide-react'
import { dayKind, type DayKind } from '@/features/flip-reading/flipDays'
import { getPhaseForDay, type CurriculumPhaseId } from '../curriculumDatabase'

/** Each week of the plan has its own colour, on the plan page and the dashboard. White text on all four passes AA. */
export const WEEK_COLOUR: Readonly<Record<CurriculumPhaseId, string>> = {
  1: '#0f766e',
  2: '#6d28d9',
  3: '#b45309',
  4: '#be185d',
}

/** What a day is about, at a glance: a book, the learner's own book, a speed day, a test. */
export const DAY_KIND_ICON: Readonly<Record<DayKind, LucideIcon>> = { flip: BookOpen, own: FolderHeart, speed: Zap, test: Flag }

export function KindIcon({ day }: { day: number }): React.JSX.Element {
  const Icon = DAY_KIND_ICON[dayKind(day)]
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: WEEK_COLOUR[getPhaseForDay(day)] }} aria-hidden="true">
      <Icon className="size-6" />
    </span>
  )
}
