import { ChevronDown } from 'lucide-react'

// Accordion on native <details>: keyboard-accessible (Enter/Space), no JavaScript.
export function Faq({ items }: { items: { q: string; a: string }[] }): React.JSX.Element {
  return (
    <div className="mx-auto max-w-[780px] space-y-3">
      {items.map((item) => (
        <details key={item.q} className="group rounded-2xl border border-r21-night/10 bg-white shadow-sm open:shadow-md">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-[17px] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <ChevronDown className="h-5 w-5 flex-none text-r21-night transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="px-5 pb-5 text-r21-muted">{item.a}</p>
        </details>
      ))}
    </div>
  )
}
