import { GoldButton } from '@/components/retreat21/ui'

// A gold button with, optionally, its one-line promise underneath. On /4-day-class the button opens
// WhatsApp (with "4 रातें" already typed) and the line says so; on the home page it goes to /4-day-class.
export function CtaBlock({ href, label, note, tone = 'light', newTab = true, className = '' }: { href: string; label: string; note?: string | undefined; tone?: 'light' | 'dark'; newTab?: boolean; className?: string }): React.JSX.Element {
  return (
    <div data-cta className={`flex flex-col items-center ${className}`}>
      <GoldButton href={href} newTab={newTab} className="w-full sm:w-auto sm:min-w-[300px]">
        {label}
      </GoldButton>
      {note !== undefined && note !== '' && <p className={`mt-3 text-[15px] ${tone === 'dark' ? 'text-r21-cream-dim' : 'text-r21-muted'}`}>{note}</p>}
    </div>
  )
}
