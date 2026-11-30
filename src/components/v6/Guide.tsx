import Image from "next/image";
import type { Lang } from "@/content/copy/global";
import { LAB } from "@/content/copy/lab";
import { PodcastEmbed } from "@/components/v4/PodcastEmbed";
import { H2, Section } from "./ui";

/** "Your guide — Dr. Kapil Dev Sharma" (LAB_PAGE_v5 ⑦), shared by the Lab and retreat pages. */
export function Guide6({ lang }: { lang: Lang }): React.JSX.Element {
  return (
  <Section band="blue">
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[420px_1fr] lg:gap-12">
      <div className="relative aspect-[6/5] w-full overflow-hidden rounded-xl shadow-[0_18px_40px_-26px_rgba(19,32,59,0.5)]">
        <Image src="/images/telepathy-workshop/dr-kapil-cta.jpg" alt={LAB.guide.portraitAlt[lang]} fill sizes="(min-width: 1024px) 420px, 92vw" className="object-cover object-top" />
      </div>
      <div>
        <h2 className={H2}>{LAB.guide.heading[lang]}</h2>
        <p className="mt-4 text-[16.5px] leading-relaxed text-ink-dim sm:text-[17.5px]">{LAB.guide.text[lang]}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {LAB.guide.badges[lang].map((badge) => (
            <li key={badge} className="rounded-full border border-[#2b57e8]/30 bg-white px-3 py-1.5 text-[13.5px] font-extrabold text-[#1F3A8A]">
              {badge}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div className="mt-12">
      <PodcastEmbed title={LAB.guide.podcastTitle[lang]} lang={lang} />
    </div>
  </Section>
  );
}
