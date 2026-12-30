import Link from 'next/link'
import { ArrowRight, FolderHeart } from 'lucide-react'
import { getAppT } from '@/lib/app-i18n/server'

/** The way to Flip Reading with the learner's own pages, from any day. */
export async function OwnBookCard(): Promise<React.JSX.Element> {
  const { t } = await getAppT()
  return (
    <Link href="/labs/flip-reading" className="play-card flex items-center gap-4 p-5" data-own-book="true">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl text-white" style={{ background: '#be185d' }} aria-hidden="true">
        <FolderHeart className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold text-foreground">{t('curriculumPlan.own.title')}</span>
        <span className="block text-sm text-muted-foreground">{t('curriculumPlan.own.hint')}</span>
      </span>
      <ArrowRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  )
}
