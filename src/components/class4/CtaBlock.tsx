import { GoldButton } from '@/components/retreat21/ui'
import { SeatButton } from '@/features/site-leads/client/SeatButton'

// A gold button with, optionally, its one-line promise underneath. With `seat` it is the site-wide
// "Book your seat" button, which opens the name + WhatsApp form on the page. Without it, it is a plain link.
export function CtaBlock({ href, label, note, tone = 'light', newTab = true, className = '', seat = false }: { href: string; label: string; note?: string | undefined; tone?: 'light' | 'dark'; newTab?: boolean; className?: string; seat?: boolean }): React.JSX.Element {
  return (
    <div {...(seat ? {} : { 'data-cta': true })} className={`flex flex-col items-center ${className}`}>
      {seat ? (
        <SeatButton source="class" className="w-full sm:w-auto sm:min-w-[300px]" />
      ) : (
        <GoldButton href={href} newTab={newTab} className="w-full sm:w-auto sm:min-w-[300px]">
          {label}
        </GoldButton>
      )}
      {note !== undefined && note !== '' && <p className={`mt-3 text-[15px] ${tone === 'dark' ? 'text-r21-cream-dim' : 'text-r21-muted'}`}>{note}</p>}
    </div>
  )
}
