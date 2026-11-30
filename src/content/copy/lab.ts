// LAB_PAGE_v5 — Intuition Lab (/intuition-lab), word for word (replaces COPY_v4 "पेज 2").
// [date] [dates] [days] [seats] [total] [start] are filled from settings.
import type { FaqId } from "./faq";

export const LAB = {
  metaTitle: { en: "Intuition Lab — 3 Live Evenings · ₹999 · Dr. Kapil", hi: "Intuition Lab — 3 Live Evenings · ₹999 · Dr. Kapil" },
  metaDesc: {
    en: "Decision clarity, heart-brain coherence, telepathy. Practised in pairs. 30 seats. Full refund after the first evening.",
    hi: "फैसले की स्पष्टता, heart-brain coherence, telepathy। जोड़ी में अभ्यास। 30 सीट। पहली शाम के बाद पूरी refund।",
  },

  // ① Hero
  badge: { en: "Live on Zoom · [date] · Only [total] seats", hi: "Zoom पर लाइव · [date] · सिर्फ़ [total] सीट" },
  h1: { en: "You already know. You just don't trust it.", hi: "आपको पहले से पता है। भरोसा नहीं है बस।" },
  sub: {
    en: "How many times did a quiet voice inside say \"wait\" — you didn't listen, and regretted it later? That voice is your intuition. In three live evenings, Dr. Kapil shows you how to hear it, recognise it and trust it — not by lecturing, but by practising in pairs.",
    hi: "कितनी बार ऐसा हुआ — अंदर से आवाज़ आई \"रुक जाओ\", आपने नहीं सुनी, और बाद में पछताए? वह आवाज़ आपकी intuition है। तीन लाइव शाम में डॉ. कपिल आपको उसे सुनना, पहचानना और उस पर भरोसा करना सिखाएँगे — सिर्फ़ सुनाकर नहीं, जोड़ी में अभ्यास करवाकर।",
  },
  chips: [
    { en: "Clear decisions", hi: "साफ़ फैसले" },
    { en: "Calm under pressure", hi: "दबाव में शांति" },
    { en: "Deeper connection", hi: "रिश्तों में गहरा जुड़ाव" },
  ],
  cta: { en: "Book my seat — ₹999", hi: "मेरी सीट बुक करें — ₹999" },
  ctaReviews: { en: "Watch real reviews ↓", hi: "असली रिव्यू देखें ↓" },
  trust: {
    en: "PhD · 15 years a professor · 12 years of mind coaching · 500+ workshops · 10,000+ people trained",
    hi: "PhD · 15 साल प्रोफ़ेसर · 12 साल माइंड कोचिंग · 500+ वर्कशॉप · 10,000+ लोग",
  },
  card: {
    price: { en: "₹999", hi: "₹999" },
    items: [
      { en: "3 live evenings", hi: "3 लाइव शाम" },
      { en: "[days]", hi: "[days]" },
      { en: "8:00–10:30 PM IST", hi: "रात 8:00–10:30" },
      { en: "Zoom", hi: "Zoom" },
      { en: "Hindi + English", hi: "हिंदी + अंग्रेज़ी" },
      { en: "Full refund within 24 hours of evening 1", hi: "पहली शाम के 24 घंटे तक पूरी refund" },
    ],
    cta: { en: "Book my seat", hi: "सीट बुक करें" },
  },

  // ② Problem
  problem: {
    heading: { en: "Is this your story?", hi: "क्या यह आपकी कहानी है?" },
    cards: [
      { title: { en: "\"My mind won't switch off\"", hi: "\"दिमाग़ रुकता ही नहीं\"" }, text: { en: "The moment you lie down, the same thoughts start circling.", hi: "रात को लेटते ही वही बातें घूमने लगती हैं।" } },
      { title: { en: "\"I get stuck on decisions\"", hi: "\"फ़ैसले में अटक जाता हूँ\"" }, text: { en: "Hours of thinking, and still no certainty.", hi: "घंटों सोचते हैं, फिर भी पक्का नहीं होता।" } },
      { title: { en: "\"I freeze when it matters\"", hi: "\"ज़रूरी पल में घबराहट\"" }, text: { en: "A meeting, an interview, a trade — heart racing, mind blank.", hi: "मीटिंग, interview या trade — दिल तेज़, दिमाग़ ख़ाली।" } },
      { title: { en: "\"My own people feel far away\"", hi: "\"अपने ही दूर लगते हैं\"" }, text: { en: "Everyone is home, yet you don't feel connected.", hi: "घर में सब हैं, फिर भी जुड़ाव महसूस नहीं होता।" } },
      { title: { en: "\"I meditate, but nothing happens\"", hi: "\"ध्यान करता हूँ, पर कुछ होता नहीं\"" }, text: { en: "Years of practice, no inner experience.", hi: "सालों का अभ्यास, पर अंदर कोई अनुभव नहीं।" } },
      { title: { en: "\"I knew it inside…\"", hi: "\"अंदर से पता था…\"" }, text: { en: "The answer was there. You didn't trust it.", hi: "सही जवाब अंदर था, पर भरोसा नहीं किया।" } },
    ],
    // COPY_v8 bridge — the page's pause.
    bridge: {
      en: "This isn't a weakness. When the mind is noisy, the inner voice gets buried. The answer isn't more thinking — it's quieting the mind so you can hear that voice again. That's exactly what these three evenings do.",
      hi: "यह आपकी कमज़ोरी नहीं है। जब मन शोर करता है, तो अंदर की आवाज़ दब जाती है। हल ज़्यादा सोचना नहीं है — मन शांत करके उस आवाज़ को फिर से सुनना है। ये तीन शाम ठीक यही करती हैं।",
    },
  },

  // ③ COPY_v8: before → after (replaces the six benefit cards).
  benefits: {
    heading: { en: "What changes for you", hi: "आपके लिए क्या बदलेगा" },
    beforeLabel: { en: "Before", hi: "पहले" },
    afterLabel: { en: "After", hi: "बाद" },
    rows: [
      { before: { en: "Doubt on every decision", hi: "हर फ़ैसले पर शक" }, after: { en: "A two-minute inner check before you decide", hi: "फ़ैसले से पहले 2 मिनट का अंदर का check, और साफ़ जवाब" } },
      { before: { en: "Panic when it matters", hi: "ज़रूरी पल में घबराहट" }, after: { en: "Your own way to settle body and mind in 20 minutes", hi: "20 मिनट में शरीर और मन शांत करने का अपना तरीका" } },
      { before: { en: "Distance from loved ones", hi: "अपनों से दूरी" }, after: { en: "Practice in sending and sensing feelings without words", hi: "शब्दों के बिना भावना भेजने और महसूस करने का अभ्यास" } },
      { before: { en: "Nothing \"happens\" in meditation", hi: "ध्यान में कुछ \"होता\" नहीं" }, after: { en: "Feeling something for the first time — not just hearing about it", hi: "पहली बार कुछ महसूस करना — सिर्फ़ सुनना नहीं" } },
    ],
  },

  // ④ The 3 evenings
  evenings: {
    heading: { en: "The 3 evenings", hi: "तीन शाम" },
    feelLabel: { en: "You'll feel:", hi: "आप महसूस करेंगे:" },
    fullSchedule: { en: "Full schedule", hi: "पूरा समय-क्रम" },
    cards: [
      {
        title: { en: "Evening 1 — Heart and mind on one rhythm", hi: "शाम 1 — दिल और दिमाग़ एक लय में" },
        text: {
          en: "Under fear and stress, heart and mind pull apart. You'll learn Heart-Brain Coherence — a simple practice that settles the body in 20 minutes. Then your first inner-voice exercise.",
          hi: "डर और तनाव में दिल और दिमाग़ अलग-अलग चलते हैं। आप Heart-Brain Coherence सीखेंगे — एक आसान अभ्यास जो 20 मिनट में शरीर को शांत कर देता है। फिर अंदर की आवाज़ का पहला अभ्यास।",
        },
        feel: { en: "what a quiet mind actually feels like.", hi: "शांत मन असल में कैसा लगता है।" },
        photo: "138",
      },
      {
        title: { en: "Evening 2 — Telepathy, in pairs", hi: "शाम 2 — Telepathy, जोड़ी में" },
        text: {
          en: "The method first, then three rounds with a partner — one sends, one receives. Then you switch.",
          hi: "पहले तरीका, फिर एक साथी के साथ तीन राउंड — एक भेजता है, एक पकड़ता है। फिर आप जगह बदलते हैं।",
        },
        feel: { en: "the moment your partner catches exactly what you sent.", hi: "वह पल, जब आपका साथी वही पकड़ ले जो आपने भेजा।" },
        photo: null,
      },
      {
        title: { en: "Evening 3 — Cosmic fusion, and making it stick", hi: "शाम 3 — Cosmic fusion, और इसे आदत बनाना" },
        text: {
          en: "A guided practice joining your prana with universal energy, and a 10-minute daily plan to keep going at home.",
          hi: "अपने प्राण को universal energy से जोड़ने का guided अभ्यास, और घर पर जारी रखने का 10 मिनट का रोज़ का प्लान।",
        },
        feel: { en: "recharged — and confident to continue on your own.", hi: "नई ऊर्जा, और खुद आगे बढ़ने का भरोसा।" },
        photo: "061",
      },
    ],
    live: {
      heading: { en: "See it happen in a real workshop", hi: "असली वर्कशॉप में होते देखें" },
      caption: { en: "Recorded live during the workshop. Unedited.", hi: "वर्कशॉप के दौरान लाइव रिकॉर्ड किया गया। बिना एडिट।" },
    },
  },

  // ⑤ Who it's for
  whoFor: {
    heading: { en: "Who it's for", hi: "यह किसके लिए है" },
    cards: [
      { title: { en: "Traders & business owners", hi: "ट्रेडर और बिज़नेस वाले" }, text: { en: "make decisions from clarity, not panic. No signals, no tips — just a calmer, sharper mind.", hi: "घबराहट से नहीं, स्पष्टता से फैसले। कोई सिग्नल या टिप नहीं — बस शांत और तेज़ मन।" } },
      { title: { en: "Professionals", hi: "प्रोफेशनल" }, text: { en: "speak up in meetings and trust your first read of a situation.", hi: "मीटिंग में खुलकर बोलें और हालात की पहली समझ पर भरोसा करें।" } },
      { title: { en: "Seekers & meditators", hi: "साधक और ध्यान करने वाले" }, text: { en: "move from practice to real experience: energy, connection, inner guidance.", hi: "अभ्यास से असली अनुभव तक: ऊर्जा, जुड़ाव, अंदर का मार्गदर्शन।" } },
      { title: { en: "People who freeze under pressure", hi: "दबाव में अटक जाने वाले" }, text: { en: "a simple practice to stay steady when fear rises.", hi: "डर उठे तब भी स्थिर रहने का आसान अभ्यास।" } },
    ],
  },

  // ⑥ Reviews
  reviews: {
    heading: { en: "What participants say", hi: "प्रतिभागी क्या कहते हैं" },
    sub: { en: "Real people from our workshops. Their words, unedited.", hi: "हमारी वर्कशॉप के असली लोग। उनके शब्द, बिना एडिट।" },
    groupCaption: { en: "Many voices, one workshop", hi: "एक वर्कशॉप, कई आवाज़ें" },
    more: { en: "Watch more reviews on YouTube →", hi: "YouTube पर और रिव्यू देखें →" },
    photoAlt: { en: "Participants at a Mind Ur Mind workshop", hi: "Mind Ur Mind वर्कशॉप में प्रतिभागी" },
  },

  // ⑦ Your guide
  guide: {
    heading: { en: "Your guide — Dr. Kapil Dev Sharma", hi: "आपके मार्गदर्शक — डॉ. कपिल देव शर्मा" },
    text: {
      en: "For 15 years Dr. Kapil taught English literature as a professor. In 2016 he spent a full year in the Himalayas practising kriya yoga and prana. Since 2014 he has trained more than 10,000 people in 500+ workshops — always through practice, never just lectures.",
      hi: "डॉ. कपिल 15 साल प्रोफ़ेसर रहे और अंग्रेज़ी साहित्य पढ़ाया। 2016 में उन्होंने पूरा एक साल हिमालय में क्रिया योग और प्राण का अभ्यास किया। 2014 से अब तक वे 500+ वर्कशॉप में 10,000 से ज़्यादा लोगों को प्रशिक्षित कर चुके हैं — हमेशा अभ्यास से, सिर्फ़ भाषण से नहीं।",
    },
    badges: {
      en: ["PhD, English Literature", "15 years professor", "12 years mind coaching", "500+ workshops", "10,000+ people", "Himalayas, 2016"],
      hi: ["PhD, अंग्रेज़ी साहित्य", "15 साल प्रोफ़ेसर", "12 साल माइंड कोचिंग", "500+ वर्कशॉप", "10,000+ लोग", "हिमालय, 2016"],
    },
    podcastTitle: { en: "Dr. Kapil Dev Sharma on Solomon Daniel's Podcast", hi: "डॉ. कपिल देव शर्मा — Solomon Daniel के पॉडकास्ट पर" },
    portraitAlt: { en: "Dr. Kapil Dev Sharma", hi: "डॉ. कपिल देव शर्मा" },
  },

  // ⑧ Everything you get
  get: {
    heading: { en: "Everything you get", hi: "आपको क्या-क्या मिलेगा" },
    items: [
      { en: "3 live evenings with Dr. Kapil — 7.5 hours", hi: "डॉ. कपिल के साथ 3 लाइव शाम — 7.5 घंटे" },
      { en: "Guided pair practice for telepathy and intuition", hi: "telepathy और intuition का guided जोड़ी अभ्यास" },
      { en: "Live Q&A every evening", hi: "हर शाम लाइव सवाल-जवाब" },
      { en: "Your 10-minute daily practice plan", hi: "आपका दस मिनट का रोज़ का अभ्यास प्लान" },
      { en: "WhatsApp batch group for reminders and support", hi: "रिमाइंडर और सपोर्ट के लिए WhatsApp बैच ग्रुप" },
    ],
  },

  // ⑨ Price + guarantee
  price: {
    price: { en: "₹999", hi: "₹999" },
    line: { en: "All 3 evenings · [date] · 8:00–10:30 PM IST · Only [total] seats — [seats] left", hi: "तीनों शाम · [date] · रात 8:00–10:30 · सिर्फ़ [total] सीट — [seats] बाकी" },
    payFull: { en: "Pay by UPI or card.", hi: "UPI या कार्ड से भुगतान।" },
    // v7: no two-part payment link yet — ask on WhatsApp.
    paySplit: { en: "Want to pay in two parts? Ask on WhatsApp →", hi: "दो हिस्सों में भुगतान करना है? WhatsApp पर पूछें →" },
    guaranteeLabel: { en: "Guarantee:", hi: "गारंटी:" },
    guarantee: {
      en: "Attend the first evening. If it's not for you, message us within 24 hours — full refund, no questions.",
      hi: "पहली शाम आइए। अगर आपके लिए नहीं है, तो 24 घंटे में मैसेज कीजिए — पूरी refund, कोई सवाल नहीं।",
    },
    cta: { en: "Book my seat — ₹999", hi: "सीट बुक करें — ₹999" },
  },

  // ⑩ Want to go deeper?
  deeper: {
    heading: { en: "Want to go deeper?", hi: "और गहराई में जाना चाहते हैं?" },
    before: {
      en: "Three evenings give you the first real experience. To make it a lasting skill — chakra activation, aura reading, holding telepathy under pressure, samadhi and kundalini — there is the",
      hi: "तीन शाम आपको पहला असली अनुभव देती हैं। इसे स्थायी स्किल बनाने के लिए — चक्र activation, aura reading, दबाव में telepathy, समाधि और कुंडलिनी — है",
    },
    name: { en: "21-Day Online Retreat", hi: "21-दिन ऑनलाइन रिट्रीट" },
    after: {
      en: "(Mon–Fri, 8–10 PM, from [start]). Lab participants get a special 48-hour offer.",
      hi: "(सोम–शुक्र, रात 8–10, [start] से)। Lab करने वालों के लिए 48 घंटे का खास ऑफ़र।",
    },
    link: { en: "See the 21-day retreat →", hi: "21-दिन रिट्रीट देखें →" },
  },

  faqIds: ["cant", "religion", "camera", "language", "medication", "recordings", "refund"] satisfies FaqId[],

  // ⑫ Final CTA
  final: {
    heading: { en: "You already know. Give it three evenings to prove it.", hi: "आपको पहले से पता है। तीन शाम दीजिए, खुद देख लीजिए।" },
    line: { en: "[dates] · ₹999 · [seats] of [total] left · Full refund after evening 1", hi: "[dates] · ₹999 · [total] में से [seats] सीट बाकी · पहली शाम के बाद पूरी refund" },
    cta: { en: "Book my seat — ₹999", hi: "सीट बुक करें — ₹999" },
    whatsapp: { en: "Ask on WhatsApp", hi: "WhatsApp पर पूछें" },
  },
} as const;
