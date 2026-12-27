import { GoldButton } from '@/components/retreat21/ui'
import { fourDay } from '@/content/fourDayClass'

// A WhatsApp button with its one-line promise underneath (every button on /4-day-class has it).
export function CtaBlock({ href, label, tone = 'light', className = '' }: { href: string; label: string; tone?: 'light' | 'dark'; className?: string }): React.JSX.Element {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <GoldButton href={href} className="w-full sm:w-auto sm:min-w-[300px]">
        {label}
      </GoldButton>
      <p className={`mt-3 text-[15px] ${tone === 'dark' ? 'text-r21-cream-dim' : 'text-r21-muted'}`}>{fourDay.ui.waNote}</p>
    </div>
  )
}
