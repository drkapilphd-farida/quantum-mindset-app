import type { Metadata } from 'next'
import { EyeFocusExperience } from '@/features/eye-focus/EyeFocusExperience'

export const metadata: Metadata = { title: 'Eye & Focus — Quantum Speed Reading Lab', robots: { index: false, follow: false } }

export default function EyeFocusPage(): React.JSX.Element {
  return <EyeFocusExperience />
}
