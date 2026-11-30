import Link from "next/link";
import type { ReactNode } from "react";

// The old site's look (homepage, Nov 2026): border-b sections, white cards
// with a coloured top border and soft shadow, gold buttons, mono eyebrows.

export const SECTION = "border-b border-line px-4 py-16 sm:px-8 sm:py-20";
export const CARD = "flex h-full flex-col rounded-xl bg-white p-6 shadow-[0_18px_40px_-26px_rgba(19,32,59,0.4)] sm:p-7";
export const GOLD = "inline-flex min-h-12 items-center justify-center rounded-sm bg-gold px-6 py-3 text-center text-[15.5px] font-semibold text-[#1B1508] transition-transform hover:-translate-y-0.5 hover:bg-gold-dim";
export const GHOST = "inline-flex min-h-12 items-center justify-center rounded-sm border border-line-strong px-6 py-3 text-center text-[15px] font-semibold text-ink transition-colors hover:bg-void";
export const GHOST_DARK = "inline-flex min-h-12 items-center justify-center rounded-sm border border-white/40 px-6 py-3 text-center text-[15px] font-semibold text-white transition-colors hover:bg-white/10";
export const H2 = "text-[26px] font-extrabold leading-tight sm:text-[34px]";

export function Section({ children, id, band, className = "" }: { children: ReactNode; id?: string; band?: "blue" | "mint" | "panel" | "dark"; className?: string }): React.JSX.Element {
  const bg = band === "blue" ? "band-blue" : band === "mint" ? "band-mint" : band === "panel" ? "bg-panel" : band === "dark" ? "hero-vivid text-white" : "";
  return (
    <section id={id} className={`${SECTION} ${bg} ${className}`}>
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  );
}

/** A gold (or ghost) link button; external links open in a new tab. Full width on phones. */
export function Btn({ href, children, external = false, look = "gold", className = "" }: { href: string; children: ReactNode; external?: boolean; look?: "gold" | "ghost" | "ghostDark"; className?: string }): React.JSX.Element {
  const cls = `${look === "gold" ? GOLD : look === "ghost" ? GHOST : GHOST_DARK} w-full sm:w-auto ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  if (href.startsWith("http") || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** "*felt*" in the copy → <em>felt</em>. */
export function Rich({ text }: { text: string }): React.JSX.Element {
  const parts = text.split("*");
  return <>{parts.map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : <span key={i}>{part}</span>))}</>;
}
