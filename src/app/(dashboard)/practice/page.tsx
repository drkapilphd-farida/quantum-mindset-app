import { redirect } from 'next/navigation'

/** Practice is the 30-day plan; this page used to say "coming soon". */
export default function PracticePage(): never {
  redirect('/labs/sharp-brain/thirty-day-curriculum')
}
