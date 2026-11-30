import { settings } from "@/content/settings";

// v7 (owner): the next step under the Overthinking Test result depends on the
// overall score. Moderate or high → the ₹499 21-Day Mind Reset first, with the
// live Intuition Lab as the second option. Low → the Intuition Lab first.

type Band = "low" | "moderate" | "high";
type Lang = "en" | "hi";

const COPY = {
  course: {
    title: { en: "21-Day Mind Reset — ₹499", hi: "21-Day Mind Reset — ₹499" },
    line: { en: "Self-paced: 15–20 minutes a day, at your own time. 1-month access.", hi: "अपनी रफ़्तार से: रोज़ 15–20 मिनट, अपने समय पर। 1 महीने का access।" },
    button: { en: "Start the course — ₹499", hi: "कोर्स शुरू करें — ₹499" },
    more: { en: "What's in the course →", hi: "कोर्स में क्या है →" },
  },
  lab: {
    title: { en: "Live with Dr. Kapil: Intuition Lab ₹999", hi: "डॉ. कपिल के साथ लाइव: Intuition Lab ₹999" },
    line: { en: "Three live evenings on Zoom. Evening 1 is heart-brain coherence.", hi: "Zoom पर तीन लाइव शाम। पहली शाम heart-brain coherence की है।" },
    button: { en: "See the Intuition Lab", hi: "Intuition Lab देखें" },
  },
  heading: { en: "Your next step", hi: "आपका अगला कदम" },
} as const;

function CourseOffer({ lang, primary }: { lang: Lang; primary: boolean }): React.JSX.Element {
  return (
    <div className={`rounded-sm px-6 py-6 text-left ${primary ? "border-2 border-gold bg-gold-soft" : "border border-line-strong bg-panel2"}`} data-offer="course">
      <p className="text-[17px] font-extrabold text-ink">{COPY.course.title[lang]}</p>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-dim">{COPY.course.line[lang]}</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <a href={settings.pay.overthinkingCourse} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-[15px] font-semibold ${primary ? "bg-gold text-[#1B1508]" : "border border-line-strong text-ink"}`}>
          {COPY.course.button[lang]}
        </a>
        <a href={lang === "hi" ? "/overthinking-course?lang=hi" : "/overthinking-course"} className="text-[14px] font-semibold text-ink underline decoration-gold/60 underline-offset-4">
          {COPY.course.more[lang]}
        </a>
      </div>
    </div>
  );
}

function LabOffer({ lang, primary }: { lang: Lang; primary: boolean }): React.JSX.Element {
  return (
    <div className={`rounded-sm px-6 py-6 text-left ${primary ? "border-2 border-gold bg-gold-soft" : "border border-line-strong bg-panel2"}`} data-offer="lab">
      <p className="text-[17px] font-extrabold text-ink">{COPY.lab.title[lang]}</p>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-dim">{COPY.lab.line[lang]}</p>
      <a href={lang === "hi" ? "/intuition-lab?lang=hi" : "/intuition-lab"} className={`mt-4 inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-[15px] font-semibold ${primary ? "bg-gold text-[#1B1508]" : "border border-line-strong text-ink"}`}>
        {COPY.lab.button[lang]}
      </a>
    </div>
  );
}

export function TestOffers({ lang, band }: { lang: Lang; band: Band }): React.JSX.Element {
  const courseFirst = band !== "low";
  return (
    <div className="mt-5 space-y-3" data-test-offers={courseFirst ? "course-first" : "lab-first"}>
      <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-ink-faint">{COPY.heading[lang]}</p>
      {courseFirst ? (
        <>
          <CourseOffer lang={lang} primary />
          <LabOffer lang={lang} primary={false} />
        </>
      ) : (
        <>
          <LabOffer lang={lang} primary />
          <CourseOffer lang={lang} primary={false} />
        </>
      )}
    </div>
  );
}
