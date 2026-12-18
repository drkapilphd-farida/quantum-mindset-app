import type { Metadata } from 'next'
import { ProLockedScreen } from '@/components/exercises/ProLockedScreen'
import { hasQuantumSpeedReadingProAccess } from '@/lib/subscription/hasQuantumSpeedReadingProAccess'
import { KeywordExperience } from '@/features/memory-studio/components/KeywordExperience'

export const metadata: Metadata = { title: 'Keyword method — Quantum Speed Reading Lab', robots: { index: false, follow: false } }

export default async function KeywordMethodPage(): Promise<React.JSX.Element> {
  if (!(await hasQuantumSpeedReadingProAccess())) return <ProLockedScreen title="Keyword method" />
  return (
    <>
      <KeywordExperience />
    </>
  )
}
