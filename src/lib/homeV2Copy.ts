import { CLARITY_SESSION, EXPERIENCE_LINE } from '@/config/site.config'
import { settings } from '@/content/settings'

// Homepage wording for `/` (English) and `/hi` (Hindi).
// Owner's offer ladder (23 Nov 2026): two doors in the hero — Sharp Brain
// (students & professionals) and the 21-Day Online Retreat (stress &
// overthinking) — then the 3 main programs (Sharp Brain, Online Retreat,
// Personal Sessions), then a "more ways" strip (Telepathy workshop,
// Rishikesh retreat, organisations). Prices come from site.config.ts.

type Bi = { hi: string; en: string }

const inr = (n: number): string => `₹${n.toLocaleString('en-IN')}`
const clarityPrice = inr(CLARITY_SESSION.priceInr)
// v6 (30 Nov 2026): dates, seats and prices of the new offer come from content/settings.ts.
const t = settings.retreat21.tiers
const labDates = settings.lab.datesShort
const retreatFrom = inr(t.week1.price)
const retreatSeats = t.week1.seats + t.twoWeeks.seats + t.full.seats

export const homeV2 = {
  meta: {
    // COPY_v4 "पेज 1" meta title/description.
    title: {
      hi: 'इंट्यूशन और टेलीपैथी, Zoom पर लाइव — डॉ. कपिल देव शर्मा',
      en: 'Intuition & Telepathy, Live on Zoom — Dr. Kapil Dev Sharma',
    },
    description: {
      hi: 'तीन लाइव शाम। Intuition, heart-brain coherence और telepathy, जोड़ी में अभ्यास। ₹999, पहली शाम के बाद पूरी refund। कोई फ्री वेबिनार नहीं।',
      en: 'Three live evenings. Intuition, heart-brain coherence and telepathy, practised in pairs. ₹999, full refund after evening one. No free webinar.',
    },
  },
  hero: {
    strip: { hi: `डॉ. कपिल देव शर्मा · ${EXPERIENCE_LINE.hi}`, en: `Dr. Kapil Dev Sharma · ${EXPERIENCE_LINE.en}` },
    h1: { hi: 'आपको पहले से पता है। भरोसा नहीं है बस।', en: "You already know. You just don't trust it." },
    sub: {
      // COPY_v8
      hi: 'कितनी बार अंदर से आवाज़ आई — "रुक जाओ" — और आपने नहीं सुनी? वह आवाज़ आपकी intuition है। डॉ. कपिल के साथ तीन लाइव शाम में उसे सुनना और उस पर भरोसा करना सीखिए।',
      en: 'How many times did a quiet voice inside say "wait" — and you didn\'t listen? That voice is your intuition. Learn to hear it and trust it, in three live evenings with Dr. Kapil.',
    },
    // PROMPT v6: the Lab button and its date under the sub.
    cta: { hi: 'सीट बुक करें — ₹999', en: 'Book my seat — ₹999' },
    ctaDate: { hi: settings.lab.dates.hi, en: settings.lab.dates.en },
    doors: [
      {
        id: 'intuition-lab',
        who: { hi: 'Intuition · Telepathy', en: 'Intuition · Telepathy' },
        title: { hi: 'Intuition Lab', en: 'Intuition Lab' },
        line: { hi: `3 लाइव शाम · ${labDates.hi}`, en: `3 live evenings · ${labDates.en}` },
        price: { hi: '₹999', en: '₹999' },
        hrefEn: '/intuition-lab',
        hrefHi: '/intuition-lab?lang=hi',
      },
      {
        id: 'online-retreat',
        who: { hi: 'तनाव और ओवरथिंकिंग', en: 'Stress & overthinking' },
        title: { hi: '21 दिन का ऑनलाइन रिट्रीट', en: '21-Day Online Retreat' },
        line: { hi: `सोम–शुक्र, रात 8–10 · ${settings.retreat21.startShort.hi} से`, en: `Mon–Fri, 8–10 PM · starts ${settings.retreat21.startShort.en}` },
        price: { hi: `${retreatFrom} से`, en: `from ${retreatFrom}` },
        hrefEn: '/online-retreat',
        hrefHi: '/online-retreat?lang=hi',
      },
    ],
    smallLine: {
      hi: `Intuition Lab ₹999 · ऑनलाइन रिट्रीट ${retreatFrom} से · क्लैरिटी सेशन ${clarityPrice}`,
      en: `Intuition Lab ₹999 · Online Retreat from ${retreatFrom} · Clarity Session ${clarityPrice}`,
    },
  },
  paths: {
    heading: { hi: 'तीन रास्ते — अपना चुनिए', en: 'Three ways to work with Dr. Kapil' },
    lab: {
      eyebrow: { hi: '3 लाइव शाम · Zoom', en: '3 live evenings · Zoom' },
      title: { hi: 'Intuition Lab', en: 'Intuition Lab' },
      line: {
        hi: 'तीन लाइव शाम में intuition जगाइए, दिल और दिमाग़ का शोर शांत कीजिए, और जोड़ी में telepathy खुद महसूस कीजिए।',
        en: 'Three live evenings to wake up your intuition, calm the noise in your heart and mind, and feel telepathy for yourself, in pairs.',
      },
      // LAB_PAGE_v5 benefit chips.
      benefits: [
        { hi: 'साफ़ फैसले', en: 'Clear decisions' },
        { hi: 'दबाव में शांति', en: 'Calm under pressure' },
        { hi: 'रिश्तों में गहरा जुड़ाव', en: 'Deeper connection' },
      ],
      price: '₹999',
      priceNote: { hi: `${settings.lab.dates.hi} · रात 8:00–10:30 · ${settings.lab.seatsTotal} सीट`, en: `${settings.lab.dates.en} · 8:00–10:30 PM IST · ${settings.lab.seatsTotal} seats` },
      button: { hi: 'सीट बुक करें', en: 'Book my seat' },
    },
    retreat: {
      eyebrow: { hi: 'तनाव, नींद और ओवरथिंकिंग के लिए', en: 'For stress, sleep and overthinking' },
      title: { hi: '21 दिन का ऑनलाइन रिट्रीट', en: '21-Day Online Retreat' },
      points: [
        { hi: 'सोम–शुक्र, रात 8–10 (वीकेंड खाली)', en: 'Mon–Fri, 8–10 PM (weekends off)' },
        { hi: settings.retreat21.dates.hi, en: settings.retreat21.dates.en },
        { hi: '15 लाइव शाम', en: '15 live evenings' },
      ],
      tiers: [
        { label: { hi: 'हफ्ता 1', en: 'Week 1' }, price: inr(t.week1.price) },
        { label: { hi: 'दो हफ्ते', en: 'Two weeks' }, price: inr(t.twoWeeks.price) },
        { label: { hi: 'पूरे 21 दिन', en: 'Full 21 days' }, price: inr(t.full.price) },
      ],
      priceNote: { hi: `${retreatSeats} सीट`, en: `${retreatSeats} seats` },
      button: { hi: 'रिट्रीट देखिए', en: 'See the retreat' },
    },
    sessions: {
      eyebrow: { hi: 'डॉ. कपिल के साथ 1-on-1', en: '1-on-1 with Dr. Kapil' },
      title: { hi: 'पर्सनल सेशन', en: 'Personal Sessions' },
      line: { hi: 'आपकी अपनी स्थिति पर निजी काम — मन, परफ़ॉर्मेंस और आध्यात्मिक साधना (साधना सिर्फ़ 1-on-1)।', en: 'Private work on your own situation — mind, performance and spiritual practice (spiritual practices are 1-on-1 only).' },
      steps: [
        { hi: `क्लैरिटी सेशन — ${clarityPrice}, 60 मिनट`, en: `Clarity Session — ${clarityPrice}, 60 minutes` },
        { hi: 'फिर आपका प्लान: 2 दिन से 6 महीने', en: 'Then your plan: 2 days to 6 months' },
        { hi: `7 दिन में प्लान लेने पर ${clarityPrice} एडजस्ट`, en: `${clarityPrice} adjusted if you join within 7 days` },
      ],
      book: { hi: `क्लैरिटी सेशन बुक करें — ${clarityPrice}`, en: `Book Clarity Session — ${clarityPrice}` },
      button: { hi: 'सारे प्रोग्राम देखिए →', en: 'See all programs →' },
      note: { hi: 'कोचिंग और सपोर्ट — मेडिकल इलाज नहीं।', en: 'Coaching and support — not medical care.' },
    },
  },
  more: {
    heading: { hi: 'और भी', en: 'More ways to join' },
    items: [
      { id: 'mumbai', title: { hi: 'मुंबई 2-दिन वर्कशॉप', en: 'Mumbai 2-day workshop' }, line: { hi: `${settings.mumbai.dates.hi} · ₹1,000 से सीट बुक`, en: `${settings.mumbai.dates.en} · book your seat from ₹1,000` }, price: '₹1,000', href: '/mumbai-workshop', external: false },
      { id: 'lonavala', title: { hi: 'लोनावला रिट्रीट', en: 'Lonavala Retreat' }, line: { hi: `${settings.lonavala.dates.hi} · 4 दिन · ${settings.lonavala.seats} सीट · रहना + खाना`, en: `${settings.lonavala.dates.en} · 4 days · ${settings.lonavala.seats} seats · stay + food` }, price: inr(settings.lonavala.price), href: '/residential-retreats', external: false },
      { id: 'rishikesh', title: { hi: 'ऋषिकेश रिट्रीट', en: 'Rishikesh Retreat' }, line: { hi: `${settings.rishikesh.dates.hi} · 5 दिन · ${settings.rishikesh.seats} सीट · रहना + खाना`, en: `${settings.rishikesh.dates.en} · 5 days · ${settings.rishikesh.seats} seats · stay + food` }, price: inr(settings.rishikesh.price), href: '/residential-retreats', external: false },
      { id: 'organisations', title: { hi: 'संस्थाओं के लिए', en: 'For Organisations' }, line: { hi: 'कंपनियों और स्कूलों के लिए वर्कशॉप', en: 'Workshops for companies and schools' }, price: null, href: '/corporate', external: false },
    ] as { id: string; title: Bi; line: Bi; price: string | null; href: string; external: boolean }[],
    // BRIEF v4: the one place the offline cities are listed.
    cities: { hi: 'पहले मुंबई, फिर पुणे, अहमदाबाद और वडोदरा।', en: 'Mumbai first, then Pune, Ahmedabad and Vadodara.' },
  },
  // Owner (homepage upgrade, Nov 2026): one line of 4 facts under the hero.
  trust: [
    { hi: 'PhD · 15 साल प्रोफ़ेसर', en: 'PhD · 15 years professor' },
    { hi: '12+ साल माइंड कोचिंग', en: '12+ years mind coaching' },
    { hi: '500+ वर्कशॉप', en: '500+ workshops' },
    { hi: 'Solomon Daniel के पॉडकास्ट पर फ़ीचर्ड', en: "Featured on Solomon Daniel's Podcast" },
  ] as Bi[],
  howSessions: {
    heading: { hi: 'पर्सनल सेशन कैसे होते हैं', en: 'How Personal Sessions work' },
    steps: [
      {
        lead: { hi: `क्लैरिटी सेशन, ${CLARITY_SESSION.minutes} मिनट, ${clarityPrice}`, en: `Clarity Session, ${CLARITY_SESSION.minutes} min, ${clarityPrice}` },
        rest: { hi: 'अपना पैटर्न समझिए और पहला बदलाव महसूस कीजिए।', en: 'understand your pattern and feel the first shift.' },
      },
      {
        lead: { hi: 'आपका प्लान', en: 'Your plan' },
        rest: { hi: `2 दिन से 6 महीने तक; 7 दिन के भीतर प्लान चुनने पर ${clarityPrice} एडजस्ट हो जाते हैं।`, en: `from 2 days to 6 months; the ${clarityPrice} is adjusted if you choose a plan within 7 days.` },
      },
      {
        lead: { hi: '1-on-1 सेशन + हर सेशन के बाद एक मेडिटेशन रिकॉर्डिंग।', en: '1-on-1 sessions + a meditation recording after every session.' },
        rest: null,
      },
    ] as { lead: Bi; rest: Bi | null }[],
    button: { hi: `क्लैरिटी सेशन बुक करें — ${clarityPrice}`, en: `Book Clarity Session — ${clarityPrice}` },
  },
  meet: {
    heading: { hi: 'डॉ. कपिल से मिलिए', en: 'Meet Dr. Kapil' },
    lines: [
      { hi: '15 साल प्रोफ़ेसर (PhD, अंग्रेज़ी साहित्य)।', en: '15 years as a professor (PhD, English Literature).' },
      { hi: '2016: हिमालय में पूरे एक साल की साधना।', en: '2016: a full year of sadhana in the Himalayas.' },
      { hi: '2014 से: 500+ वर्कशॉप, 10,000+ लोग; 12+ साल 1-on-1 माइंड कोचिंग।', en: 'Since 2014: 500+ workshops, 10,000+ people; 12+ years of 1-on-1 mind coaching.' },
    ] as Bi[],
    story: { hi: 'मेरी कहानी →', en: 'My story →' },
  },
  // COPY_v8: "Moments from our workshops" — under the Three ways cards.
  moments: {
    heading: { hi: 'हमारी workshops के कुछ पल', en: 'Moments from our workshops' },
    photos: [
      { code: '002', caption: { hi: 'ध्यान का पहला अनुभव', en: 'A first taste of stillness' } },
      { code: '061', caption: { hi: 'मन शांत, आँखें बंद', en: 'Quiet mind, closed eyes' } },
      { code: '019', caption: { hi: 'ऋषिकेश retreat, गंगा किनारे', en: 'Rishikesh retreat, by the Ganga' } },
      { code: '052', caption: { hi: 'Residential retreat में सुबह का ध्यान', en: 'Morning practice at a residential retreat' } },
      { code: '138', caption: { hi: 'Heart-brain coherence का अभ्यास', en: 'Practising heart-brain coherence' } },
      { code: '000', caption: { hi: 'एक workshop, एक परिवार', en: 'One workshop, one family' } },
    ] as const,
  },
  // v6: the free test card under "Meet Dr. Kapil" (owner's wording).
  freeTest: {
    heading: { hi: 'क्या आप ज़्यादा सोचते हैं?', en: 'Overthinking?' },
    line: { hi: '3 मिनट में जानिए।', en: 'Find out where you stand.' },
    strip: { hi: 'क्या आप ज़्यादा सोचते हैं? 3 मिनट का फ्री टेस्ट दीजिए', en: 'Overthinking? Start with the 3-minute free test' },
  },
  finalCta: {
    // Owner's heading is Hindi; the English page shows the same line in English.
    heading: { hi: 'आपका पहला कदम आज।', en: 'Your first step, today.' },
    clarity: { hi: `क्लैरिटी सेशन बुक करें — ${clarityPrice}`, en: `Book Clarity Session — ${clarityPrice}` },
    lab: { hi: 'Intuition Lab — ₹999', en: 'Intuition Lab — ₹999' },
    clarityShort: { hi: `क्लैरिटी सेशन ${clarityPrice}`, en: `Clarity Session ${clarityPrice}` },
    retreat: { hi: 'ऑनलाइन रिट्रीट देखिए', en: 'See the Online Retreat' },
  },
  reviews: {
    heading: { hi: 'प्रतिभागी क्या कहते हैं', en: 'What participants say' },
    caption: { hi: 'हमारी Telepathy वर्कशॉप के असली लोग। उनके शब्द, बिना एडिट।', en: 'Real people from our Telepathy workshops. Their words, unedited.' },
    more: { hi: 'YouTube पर और रिव्यू देखें →', en: 'Watch more reviews on YouTube →' },
    // Reviews v5: link from the Mumbai card to the reviews.
    watch: { hi: 'रिव्यू देखें ↓', en: 'Watch reviews ↓' },
  },
  // Owner (schools page brief, 15 Nov 2026): a "For Schools" card on the home page.
  schools: {
    eyebrow: { hi: 'स्कूलों के लिए', en: 'For Schools' },
    lead: { hi: 'Principal या school management में हैं?', en: 'Principal or school management?' },
    body: {
      hi: 'EEG Brain & Focus Assessment से अपने students का focus, memory और reading speed देखिए, और 30 दिन में बढ़ाइए। एक class के लिए pilot मुफ़्त।',
      en: "See your students' focus, memory and reading speed with an EEG Brain & Focus Assessment, and grow them in 30 days. The pilot for one class is free.",
    },
    button: { hi: 'Sharp Brain for Schools देखिए', en: 'See Sharp Brain for Schools' },
  },
  franchise: {
    lead: { hi: 'टीचर, ट्यूशन या एजुप्रेन्योर हैं?', en: 'Teacher, tutor or edupreneur?' },
    body: { hi: 'अपने इलाके में Sharp Brain चलाइए — ट्रेनिंग, ऐप, डैशबोर्ड और मार्केटिंग किट के साथ।', en: 'Bring Sharp Brain to your area — with training, the app, a dashboard and a marketing kit.' },
    button: { hi: 'पार्टनर बनिए', en: 'Become a Partner' },
  },
} satisfies Record<string, unknown>

/** Personal Sessions review Shorts for the homepage row (from the reviews data: mind, meditation, telepathy — no Sharp Brain). */
export const HOME_SESSION_REVIEW_IDS: readonly string[] = ['otIFQVpc-RQ', 'SPD1x72viiU', 'QjoJl5R0bBk', '4Qiz0rkpTwc', 'VA_IKWt4f2g', 'Nji0LLBwhtc', 'QwMZfl9jLvA']

export type HomeLang = 'hi' | 'en'

export const say = (text: Bi, lang: HomeLang): string => text[lang]

/** Sharp Brain in the visitor's language (Hindi version at ?lang=hi). */
export function sharpBrainHref(lang: HomeLang, hash = ''): string {
  return lang === 'hi' ? `/programs/sharp-brain?lang=hi${hash}` : `/programs/sharp-brain${hash}`
}
