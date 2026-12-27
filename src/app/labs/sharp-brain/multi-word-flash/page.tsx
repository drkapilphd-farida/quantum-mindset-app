import type { Metadata } from 'next'
import { MultiWordFlashGlimpse } from '@/features/exercise-core/components/GlimpseExperiences'

export const metadata: Metadata = {
  title: 'Multi-Word Flash — Quantum Speed Reading Lab',
  robots: { index: false, follow: false },
}

export default function Page(): React.JSX.Element {
  return <MultiWordFlashGlimpse />
}
