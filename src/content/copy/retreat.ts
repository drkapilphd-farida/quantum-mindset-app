// COPY_v4 "पेज 3" — 21-Day Retreat (/retreat-21), word for word. Prices and
// seat numbers are filled from settings.retreat21 ([price], [seats]).
import type { FaqId } from "./faq";

export const RETREAT = {
  metaTitle: { en: "21-Day Online Retreat — Mon–Fri, 8–10 PM", hi: "21-दिन ऑनलाइन रिट्रीट — सोम–शुक्र, रात 8–10" },
  metaDesc: {
    en: "Three weeks of evening practice: overthinking and stress, then chakra, aura and intuition, then samadhi, kundalini and astral. Weekends off. From ₹3,999.",
    hi: "तीन हफ्ते का शाम का अभ्यास: overthinking और तनाव, फिर चक्र, aura और intuition, फिर समाधि, कुंडलिनी और astral। वीकेंड खाली। ₹3,999 से।",
  },
  // PROMPT_v5 §3: hero badge (dates from settings).
  badge: { en: "Live on Zoom · [dates] · Mon–Fri 8–10 PM", hi: "Zoom पर लाइव · [dates] · सोम–शुक्र रात 8–10" },
  h1: { en: "Three weeks. From overthinking to deep meditation.", hi: "तीन हफ्ते। Overthinking से गहरे ध्यान तक।" }, // COPY_v8
  sub: {
    en: "Monday to Friday, 8–10 PM, from home on Zoom. Each week goes one step deeper — first the noise settles, then you experience chakra and aura, then the depth of samadhi and kundalini. Weekends are yours.",
    hi: "सोम से शुक्र, रात 8–10, घर बैठे Zoom पर। हर हफ्ता एक कदम आगे — पहले मन का शोर शांत, फिर chakra और aura का अनुभव, फिर समाधि और कुंडलिनी की गहराई। शनिवार-रविवार आपके।",
  },
  note: { en: "15 live evenings across three weeks. No class on Saturday or Sunday.", hi: "तीन हफ्तों में 15 लाइव शाम। शनिवार-रविवार कोई क्लास नहीं।" },
  heroCta: { en: "Join the full 21 days — [price]", hi: "पूरे 21 दिन जुड़ें — [price]" },
  heroLine: { en: "Next batch [date] · [seats] of 40 left", hi: "अगला बैच [date] · 40 में से [seats] सीट बाकी" },
  weeks: [
    {
      label: { en: "Week 1", hi: "हफ्ता 1" },
      text: { en: "The noise — overthinking · stress · sleep · a first telepathy practice.", hi: "शोर — overthinking · तनाव · नींद · पहला telepathy अभ्यास।" },
      weekend: { en: "Weekend: one recorded practice and a three-line evening journal.", hi: "वीकेंड: एक रिकॉर्डेड अभ्यास और तीन लाइन की शाम की डायरी।" },
    },
    {
      label: { en: "Week 2", hi: "हफ्ता 2" },
      text: { en: "The capacity — chakra activation · aura reading · cosmic fusion · intuition.", hi: "क्षमता — चक्र activation · aura reading · cosmic fusion · intuition।" },
      weekend: { en: "Weekend: one recorded practice and one aura observation with someone at home.", hi: "वीकेंड: एक रिकॉर्डेड अभ्यास और घर में किसी एक के साथ aura अवलोकन।" },
    },
    {
      label: { en: "Week 3", hi: "हफ्ता 3" },
      text: { en: "The depth — samadhi · kundalini · astral · your personal plan.", hi: "गहराई — समाधि · कुंडलिनी · astral · आपका अपना प्लान।" },
      weekend: { en: "Weekend: one recorded practice and your written plan for the next ninety days.", hi: "वीकेंड: एक रिकॉर्डेड अभ्यास और अगले नब्बे दिन का लिखा प्लान।" },
    },
  ],
  // v7: taken from the 27 Nov page (owner's own copy; Hindi added). Facts stay the v5 ones.
  whyJoin: {
    eyebrow: { en: "Why people join", hi: "लोग क्यों जुड़ते हैं" },
    heading: { en: "Which everyday struggles does this program address?", hi: "यह प्रोग्राम रोज़ की किन परेशानियों पर काम करता है?" },
    cards: [
      { title: { en: "\"It's 2 AM and my mind is still running\"", hi: "\"रात 2 बजे भी दिमाग़ चल रहा है\"" }, text: { en: "Work is over, thoughts aren't. Broken sleep, tired mornings.", hi: "काम ख़त्म, पर विचार नहीं। नींद टूटती है, सुबह थकान रहती है।" } },
      { title: { en: "\"Snapping over small things, then regret\"", hi: "\"छोटी बात पर ग़ुस्सा, फिर पछतावा\"" }, text: { en: "Tension at home, irritation for no reason.", hi: "घर में तनाव, बिना वजह चिड़चिड़ापन।" } },
      { title: { en: "\"Tried apps and videos\"", hi: "\"Apps, videos — सब आज़माया\"" }, text: { en: "Relief for a while, then back to square one. Depth doesn't come alone, without guidance.", hi: "थोड़ी देर आराम, फिर वही हाल। अकेले, बिना मार्गदर्शन, गहराई नहीं आती।" } },
    ],
  },
  // COPY_v8 bridge after the pain cards.
  bridge: {
    en: "Why 21 days? Because one evening gives you an experience — a habit takes three weeks. Live with Dr. Kapil every evening, a small pod of five who won't let you drop off, and a new depth every week.",
    hi: "21 दिन क्यों? क्योंकि एक शाम में अनुभव मिलता है, पर आदत तीन हफ्ते में बनती है। हर शाम डॉ. कपिल के साथ लाइव, पाँच लोगों का एक छोटा pod जो आपको छूटने नहीं देता, और हर हफ्ते एक नई गहराई।",
  },
  stories: {
    heading: { en: "Participant video stories", hi: "प्रतिभागियों की वीडियो कहानियाँ" },
    sub: { en: "Past retreat participants, in their own words.", hi: "पिछले रिट्रीट के प्रतिभागी, उनके अपने शब्दों में।" },
    photoAlt: { en: "From a retreat with Dr. Kapil", hi: "डॉ. कपिल के रिट्रीट से" },
  },
  // PROMPT_v5 §3: "What changes in 21 days" — EN from the prompt, HI its faithful translation (as the prompt asks).
  benefits: {
    heading: { en: "What changes in 21 days", hi: "21 दिन में क्या बदलता है" },
    cards: [
      { title: { en: "A quieter mind", hi: "शांत मन" }, text: { en: "By the end of week 1, your own way to settle racing thoughts before sleep.", hi: "हफ्ता 1 के आख़िर तक सोने से पहले विचारों को शांत करने का अपना तरीका।" }, icon: "brain" },
      { title: { en: "Calmer nights", hi: "रात का सुकून" }, text: { en: "A short wind-down every evening that takes the day's weight off.", hi: "हर शाम एक छोटा wind-down अभ्यास, जो दिन का बोझ उतार दे।" }, icon: "moon" },
      { title: { en: "Chakra and aura, felt", hi: "Chakra और aura, अपना अनुभव" }, text: { en: "Not read about — felt.", hi: "पढ़ा हुआ नहीं, महसूस किया हुआ।" }, icon: "sparkles" },
      { title: { en: "Intuition you can trust", hi: "Intuition जिस पर भरोसा हो" }, text: { en: "Three weeks of daily practice, so it stops being luck and becomes a skill.", hi: "तीन हफ्ते रोज़ अभ्यास, ताकि यह संयोग न रहे, स्किल बन जाए।" }, icon: "compass" },
      { title: { en: "Depth in meditation", hi: "ध्यान की गहराई" }, text: { en: "Samadhi, kundalini and astral, step by step, under Dr. Kapil's guidance.", hi: "समाधि, कुंडलिनी और astral, कदम-दर-कदम, डॉ. कपिल की निगरानी में।" }, icon: "sun" },
      { title: { en: "Never alone", hi: "अकेले नहीं" }, text: { en: "A pod of five, a backup call if you miss an evening, lifetime recordings.", hi: "पाँच लोगों का pod, छूटी शाम पर backup call, और lifetime recordings।" }, icon: "users" },
    ],
  },
  week3Note: {
    en: "Week 3 sessions are recorded by me in advance; the live hour is practice and your questions. Deep material, no rush.",
    hi: "हफ्ता 3 के सेशन मैं पहले से रिकॉर्ड करता हूँ; लाइव घंटा अभ्यास और आपके सवालों का है। गहरी सामग्री, कोई जल्दी नहीं।",
  },
  evening: {
    en: "How a two-hour evening runs: 40 minutes understanding · 50 minutes practice · 20 minutes questions · 10 minutes next step. Camera optional.",
    hi: "दो घंटे की शाम ऐसे चलती है: 40 मिनट समझ · 50 मिनट अभ्यास · 20 मिनट सवाल · 10 मिनट अगला कदम। कैमरा ज़रूरी नहीं।",
  },
  tiers: {
    week1: {
      title: { en: "Week 1 only — [price]", hi: "सिर्फ़ हफ्ता 1 — [price]" },
      items: [
        { en: "5 live evenings", hi: "5 लाइव शाम" },
        { en: "[seats] seats", hi: "[seats] सीट" },
      ],
    },
    twoWeeks: {
      title: { en: "Two weeks — [price]", hi: "दो हफ्ते — [price]" },
      items: [
        { en: "10 live evenings", hi: "10 लाइव शाम" },
        { en: "[seats] seats", hi: "[seats] सीट" },
      ],
    },
    full: {
      title: { en: "All 21 days — [price]", hi: "पूरे 21 दिन — [price]" },
      badge: { en: "Most chosen", hi: "सबसे ज़्यादा चुना गया" },
      items: [
        { en: "[seats] seats", hi: "[seats] सीट" },
        { en: "15 live evenings", hi: "15 लाइव शाम" },
        { en: "lifetime recordings", hi: "लाइफटाइम रिकॉर्डिंग" },
        { en: "a pod of five", hi: "पाँच लोगों का pod" },
        { en: "two personal review calls", hi: "दो पर्सनल रिव्यू कॉल" },
        { en: "certificate", hi: "सर्टिफिकेट" },
        { en: "day-1 and day-15 tracker", hi: "दिन-1 और दिन-15 ट्रैकर" },
      ],
    },
    // TODO(copy): COPY has no Hindi for the closed-tier button; brief says "Full".
    fullLabel: { en: "Full", hi: "Full" },
  },
  clearLine: {
    en: "Forty seats per batch: ten for week 1 only, ten for two weeks only, twenty for the full 21 days. When a tier is full, it closes.",
    hi: "हर बैच में चालीस सीट: दस सिर्फ़ हफ्ता 1, दस सिर्फ़ दो हफ्ते, बीस पूरे 21 दिन। जो tier भर जाए, वह बंद।",
  },
  // v7 (owner): upgrade during the batch, pay only the difference.
  upgrade: { en: "Start with Week 1. Want to continue? Upgrade during the batch and pay only the difference.", hi: "Week 1 से शुरू करें। आगे जारी रखना है? बैच के दौरान upgrade करें, सिर्फ़ अंतर का पैसा दें।" },
  graduate: { en: "Did the Intuition Lab? You have 48 hours after evening 3 to join week 1 at ₹2,499.", hi: "Intuition Lab किया है? शाम 3 के बाद 48 घंटे में हफ्ता 1 ₹2,499 में।" },
  finish: {
    heading: { en: "Why people finish this one", hi: "लोग इसे पूरा क्यों करते हैं" },
    points: [
      { en: "A pod of five who notice when you're missing", hi: "पाँच लोगों का pod, जो आपकी गैरहाज़िरी देखता है" },
      { en: "An evening streak you can see", hi: "दिखने वाली शाम की लगातारता" },
      { en: "Miss a day and you get a backup call", hi: "एक दिन छूटा तो backup कॉल" },
      { en: "Certificate at 15 of 15", hi: "15 में 15 पर सर्टिफिकेट" },
      { en: "Lifetime recordings", hi: "लाइफटाइम रिकॉर्डिंग" },
      { en: "One small weekend task", hi: "वीकेंड का एक छोटा काम" },
    ],
  },
  wrongFor: {
    heading: { en: "Who it's wrong for", hi: "यह किसके लिए नहीं है" },
    lines: [
      { en: "If you can't give two hours on weeknights", hi: "जो हफ्ते की रातों में दो घंटे नहीं दे सकते" },
      { en: "If you only want to watch videos", hi: "जो सिर्फ़ वीडियो देखना चाहते हैं" },
      { en: "If you want it done in a weekend", hi: "जो इसे एक वीकेंड में खत्म करना चाहते हैं" },
    ],
  },
  refund: { en: "Full refund before the first class. After that, one transfer to the next batch.", hi: "पहली क्लास से पहले पूरी refund। उसके बाद अगले बैच में एक बार ट्रांसफ़र।" },
  safety: {
    en: "Week 3 is deep practice. If you have a psychiatric or heart condition, epilepsy, or are pregnant, speak to your doctor first and tell us on WhatsApp before you book.",
    hi: "हफ्ता 3 गहरा अभ्यास है। अगर आपको मानसिक या दिल की कोई स्थिति, मिर्गी है, या आप गर्भवती हैं, तो पहले अपने डॉक्टर से बात करें और बुक करने से पहले हमें WhatsApp पर बताएँ।",
  },
  cadence: { en: "Batches run at least six weeks apart.", hi: "बैच कम से कम छह हफ्ते के अंतर पर।" },
  cadenceDates: { en: "Next two dates: [date1], [date2].", hi: "अगली दो तारीखें: [date1], [date2]।" },
  faq: {
    order: ["late", "week1", "miss", "week3safe", "recordings", "language", "refund"] as const,
    miss: {
      q: { en: "What if I miss a weekday?", hi: "What if I miss a weekday?" }, // TODO(copy): COPY gives no Hindi for this question; English shown.
      a: {
        en: "You get a short backup call and that evening's recording. Miss more than three and we move you to the next batch once, free.",
        hi: "एक छोटी backup कॉल और उस शाम की रिकॉर्डिंग मिलेगी। तीन से ज़्यादा छूटें तो एक बार अगले बैच में, मुफ़्त।",
      },
    },
    week3safe: {
      q: { en: "Is week 3 safe for a beginner?", hi: "Is week 3 safe for a beginner?" }, // TODO(copy): COPY gives no Hindi for this question; English shown.
      a: {
        en: "Yes, if you have done weeks 1 and 2. That is why it comes last, and why the live hour is practice with me watching.",
        hi: "हाँ, अगर आपने हफ्ता 1 और 2 किए हैं। इसीलिए यह आखिर में है, और लाइव घंटा मेरी निगरानी में अभ्यास है।",
      },
    },
  },
  final: {
    heading: { en: "Three weeks. Weeknights only. [date].", hi: "तीन हफ्ते। सिर्फ़ हफ्ते की रातें। [date]।" }, // v6: "Start" removed (owner)
    cta: { en: "Join the full 21 days — [price]", hi: "पूरे 21 दिन — [price]" },
    week1: { en: "Week 1 only →", hi: "सिर्फ़ हफ्ता 1 →" },
  },
} as const;

export type RetreatFaqKey = (typeof RETREAT.faq.order)[number];
export const RETREAT_FAQ_FROM_PAGE: readonly FaqId[] = ["late", "week1", "recordings", "language", "refund"];
