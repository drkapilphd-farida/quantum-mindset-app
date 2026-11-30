import type { ReactNode } from "react";
import { LanguageOverride } from "@/context/LanguageContext";
import SiteNav from "@/components/site/SiteNav";
import Footer from "@/components/Footer";
import { Tracking } from "@/components/v4/Tracking";
import type { Lang } from "@/content/copy/global";

// v6 program pages in the old site's frame: the old nav and footer, the
// warm-light page, and (on phones) a sticky price + book + WhatsApp bar.

export type StickyBar = { price: string; book: { label: string; href: string; external: boolean }; whatsapp: { label: string; href: string } };

export function Shell6({ lang, path, page, cta, sticky, children }: { lang: Lang; path: string; page: string; cta: { label: string; href: string; external: boolean }; sticky: StickyBar | null; children: ReactNode }): React.JSX.Element {
  const languageLink = lang === "hi" ? { label: "English", href: path } : { label: "हिंदी", href: `${path}?lang=hi` };
  return (
    <LanguageOverride lang={lang}>
      <div className={`warm-light min-h-screen font-sans antialiased ${sticky !== null ? "pb-[84px] sm:pb-0" : ""}`} lang={lang} data-v6-page={page}>
        <Tracking page={page} />
        <SiteNav cta={cta} languageLink={languageLink} />
        <main>{children}</main>
        <Footer />
        {sticky !== null && (
          <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-white/10 bg-[#0a1630] px-3 py-3 sm:hidden" data-sticky>
            <span className="px-1 text-[20px] font-extrabold text-white">{sticky.price}</span>
            <a href={sticky.book.href} {...(sticky.book.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex min-h-12 flex-1 items-center justify-center rounded-sm bg-gold px-3 text-[15.5px] font-semibold text-[#1B1508]">
              {sticky.book.label}
            </a>
            <a href={sticky.whatsapp.href} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-sm border border-white/40 px-3 text-[15px] font-semibold text-white">
              {sticky.whatsapp.label}
            </a>
          </div>
        )}
      </div>
    </LanguageOverride>
  );
}
