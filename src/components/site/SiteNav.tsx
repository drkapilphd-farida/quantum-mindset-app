"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LivingBrainLogo } from "../brand/LivingBrainLogo";
import { navLabels, siteNavCta, siteNavLinks, type NavLink } from "@/config/navigation";
import SeatSheet from "@/features/site-leads/client/SeatSheet";
import { openSeatSheet, trackSite } from "@/features/site-leads/client/track";

// The one site-wide header (positioning rework, copy/header-footer.md):
// the menu (Online Retreat · Quantum Speed Reading · Offline · More Programs ▾ · Reviews · Contact ·
// Personal Sessions) and one button on the right. The button defaults to "Book your seat", which
// opens the seat form over the current page (one tap); a page may pass its own primary action instead. Hindi pages
// show Hindi labels, English pages English ones (the page's
// language, see LanguageOverride). No language toggle: `/` links to
// "हिंदी" (/hi) and /hi to "English" (/); the workshop pages pass their own
// link (?lang=hi); other pages have none. On Hindi pages the logo goes to /hi. Below 1024px the links (and, below 640px, the button)
// live in the menu.

export type SiteNavCta = {
  label: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
};

const LANGUAGE_LINKS_EXTRA: Record<string, NavLink> = {
  "/offline": { label: "हिंदी", href: "/hi/offline" },
  "/hi/offline": { label: "English", href: "/offline" },
  "/antaryatra": { label: "हिंदी", href: "/hi/antaryatra" },
  "/hi/antaryatra": { label: "English", href: "/antaryatra" },
  "/retreats/lonavala": { label: "हिंदी", href: "/hi/retreats/lonavala" },
  "/hi/retreats/lonavala": { label: "English", href: "/retreats/lonavala" },
};

// Phase 4.3: the site opens in English. `/` links to "हिंदी" (/hi), /hi to "English" (/).
const LANGUAGE_LINKS: Record<string, NavLink> = {
  "/": { label: "हिंदी", href: "/hi" },
  "/hi": { label: "English", href: "/" },
  ...LANGUAGE_LINKS_EXTRA,
};

export default function SiteNav({
  cta,
  showLanguageToggle = true,
  languageLink: pageLanguageLink,
}: {
  cta?: SiteNavCta;
  /** False hides the "English" / "हिंदी" link (on `/`, `/hi` and the workshop pages). */
  showLanguageToggle?: boolean;
  /** A page's own language link (e.g. /telepathy-workshop ↔ ?lang=en). */
  languageLink?: NavLink;
}): React.JSX.Element {
  const { lang } = useLanguage();
  const pathname = usePathname();
  const labels = navLabels(lang);
  const links = siteNavLinks(lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const seatCta = cta === undefined;
  const button: SiteNavCta = cta ?? siteNavCta();
  const languageLink = !showLanguageToggle ? undefined : (pageLanguageLink ?? LANGUAGE_LINKS[pathname]);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    }
    function onPointer(event: MouseEvent): void {
      if (moreRef.current !== null && !moreRef.current.contains(event.target as Node)) setMoreOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  function linkProps(link: SiteNavCta): { target?: string; rel?: string } {
    return link.external === true ? { target: "_blank", rel: "noopener noreferrer" } : {};
  }

  // "Book your seat" (the default button) opens the seat form over this page: one tap.
  function onButtonClick(event: React.MouseEvent<HTMLAnchorElement>): void {
    if (!seatCta) {
      button.onClick?.();
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    trackSite("cta_click", { lang, source: "nav" });
    openSeatSheet("nav");
  }

  return (
    <header className={`sticky top-0 ${mobileOpen ? "z-[60]" : "z-50"} border-b border-line bg-void/90 backdrop-blur-md`}>
      <nav ref={navRef} aria-label="Main" className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <Link href={lang === "hi" ? "/hi" : "/"} className="flex flex-none items-center gap-2.5 font-mono text-sm tracking-[0.06em] text-ink">
          <LivingBrainLogo size={24} decorative={false} animated={false} />
          MIND UR MIND
        </Link>

        <div className="hidden items-center gap-5 whitespace-nowrap text-[13.5px] text-ink-dim xl:flex 2xl:gap-7">
          {links.map((link) =>
            link.children === undefined ? (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ) : (
              <div key={link.label} ref={moreRef} className="relative">
                <button
                  type="button"
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                  aria-controls="nav-more"
                  onClick={() => setMoreOpen((value) => !value)}
                  className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                  data-nav-more
                >
                  {link.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {moreOpen && (
                  <div id="nav-more" className="absolute left-0 top-full z-50 min-w-[220px] pt-2">
                    <ul className="rounded-lg border border-line bg-void py-2 shadow-xl">
                      {link.children.map((child) => (
                        <li key={child.href} className="list-none">
                          <Link href={child.href} onClick={() => setMoreOpen(false)} className="block px-4 py-2.5 text-[14px] text-ink-dim hover:bg-panel2 hover:text-ink">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ),
          )}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {languageLink !== undefined && (
            <Link href={languageLink.href} lang={languageLink.label === "English" ? "en" : "hi"} className="rounded-sm px-2 py-1.5 text-[13px] font-semibold text-ink underline decoration-gold/60 underline-offset-4 hover:decoration-gold">
              {languageLink.label}
            </Link>
          )}
          <a
            href={button.href}
            onClick={onButtonClick}
            {...linkProps(button)}
            data-nav-cta
            className="hidden whitespace-nowrap rounded-sm bg-gold px-4 py-2 text-[13px] font-semibold text-[#1B1508] transition-transform hover:-translate-y-0.5 hover:bg-[#cb9a44] sm:inline-flex"
          >
            {button.label}
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-controls="nav-mobile"
            aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-line-strong text-ink xl:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" aria-hidden="true" /> : <Menu className="h-4.5 w-4.5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="nav-mobile" className="max-h-[calc(100vh-64px)] overflow-y-auto border-t border-line bg-void px-4 pb-6 pt-4 sm:px-8 xl:hidden">
          <div className="flex flex-col">
            {links.map((link) =>
              link.children === undefined ? (
                <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="py-2.5 text-[15px] text-ink-dim hover:text-ink">
                  {link.label}
                </Link>
              ) : (
                <div key={link.label} className="py-1">
                  <p className="py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink-faint">{link.label}</p>
                  <div className="ml-3 flex flex-col border-l border-line pl-4">
                    {link.children.map((child) => (
                      <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)} className="py-2.5 text-[15px] text-ink-dim hover:text-ink">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ),
            )}
          </div>
          <a
            href={button.href}
            onClick={onButtonClick}
            {...linkProps(button)}
            className="mt-5 flex items-center justify-center rounded-sm bg-gold px-4 py-3 text-[14px] font-semibold text-[#1B1508]"
          >
            {button.label}
          </a>
        </div>
      )}
      <SeatSheet />
    </header>
  );
}
