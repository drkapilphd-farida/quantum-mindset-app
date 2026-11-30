// /residential-retreats (v7): Lonavala and Rishikesh on one page. Hero lines
// are the owner's; the rest is written for this page (EN + HI). Dates,
// check-in/out, prices and seats come from settings.lonavala / .rishikesh.

export const RESIDENTIAL = {
  metaTitle: { en: "Residential Retreats — Lonavala & Rishikesh · Dr. Kapil", hi: "Residential रिट्रीट — लोनावला और ऋषिकेश · डॉ. कपिल" },
  metaDesc: {
    en: "Two small residential retreats with Dr. Kapil Dev Sharma. Ten people each. Stay and food included. Lonavala, January 2027 · Rishikesh, March 2027.",
    hi: "डॉ. कपिल देव शर्मा के साथ दो छोटे residential रिट्रीट। हर एक में दस लोग। रहना और खाना शामिल। लोनावला, जनवरी 2027 · ऋषिकेश, मार्च 2027।",
  },
  badge: { en: "Residential · 10 people each · Stay + food included", hi: "Residential · हर एक में 10 लोग · रहना + खाना शामिल" },
  h1: { en: "Phone off. City behind. Just you and your mind.", hi: "फ़ोन बंद। शहर पीछे। सिर्फ़ आप और आपका मन।" }, // COPY_v8
  sub: {
    en: "A small residential retreat with Dr. Kapil — only ten people. Yoga and pranayama at dawn, deep meditation by day, silence at night. Stay and simple sattvic food included.",
    hi: "डॉ. कपिल के साथ छोटा residential retreat — सिर्फ़ 10 लोग। सुबह योग और प्राणायाम, दिन में गहरा ध्यान, रात को मौन। रहना और सात्विक खाना शामिल।",
  },
  // COPY_v8: pain section right after the hero.
  whyRetreat: {
    heading: { en: "Why doesn't meditation stick at home?", hi: "घर पर ध्यान क्यों टिकता नहीं?" },
    text: {
      en: "Phone, work, family — your attention breaks every ten minutes. Deep experience like samadhi and kundalini comes from a few days of continuous, uninterrupted practice. That's what a retreat gives you: no tasks, no noise — just practice and guidance.",
      hi: "फ़ोन, काम, परिवार — हर दस मिनट में ध्यान टूटता है। समाधि और कुंडलिनी जैसा गहरा अनुभव कुछ दिन लगातार, बिना रुकावट के अभ्यास से आता है। Retreat ठीक वही देता है: न कोई काम, न कोई शोर, बस अभ्यास और मार्गदर्शन।",
    },
  },
  heroCta: { en: "See the two retreats ↓", hi: "दोनों रिट्रीट देखें ↓" },
  retreats: {
    lonavala: { name: { en: "Lonavala", hi: "लोनावला" }, whatsappText: "LONAVALA" },
    rishikesh: { name: { en: "Rishikesh", hi: "ऋषिकेश" }, whatsappText: "RISHIKESH" },
    daysLabel: { en: "[days] days", hi: "[days] दिन" },
    seatsLabel: { en: "[seats] seats", hi: "[seats] सीट" },
    included: { en: "Stay + food included", hi: "रहना + खाना शामिल" },
    deposit: { en: "[deposit] holds your seat", hi: "[deposit] में सीट पक्की" },
    book: { en: "Book on WhatsApp", hi: "WhatsApp पर बुक करें" },
    venue: { en: "Venue details on WhatsApp after booking.", hi: "Venue की जानकारी booking के बाद WhatsApp पर।" },
    pastCaption: { en: "From a past retreat", hi: "पिछले retreat से" },
  },
  practise: {
    heading: { en: "What you'll practise", hi: "आप क्या अभ्यास करेंगे" },
    main: [
      { en: "Chakra activation", hi: "चक्र activation" },
      { en: "Samadhi", hi: "समाधि" },
      { en: "Kundalini", hi: "कुंडलिनी" },
      { en: "Astral", hi: "Astral" },
      { en: "Kriya yoga", hi: "क्रिया योग" },
    ],
    withLabel: { en: "With", hi: "साथ में" },
    with: [
      { en: "Yoga", hi: "योग" },
      { en: "Pranayama", hi: "प्राणायाम" },
      { en: "Tratak", hi: "त्राटक" },
    ],
  },
  day: {
    heading: { en: "A day at the retreat", hi: "रिट्रीट का एक दिन" },
    steps: [
      { title: { en: "Early morning", hi: "सुबह-सुबह" }, text: { en: "Yoga and pranayama", hi: "योग और प्राणायाम" } },
      { title: { en: "Morning", hi: "सुबह" }, text: { en: "Breakfast, then the main session with Dr. Kapil", hi: "नाश्ता, फिर डॉ. कपिल के साथ मुख्य सेशन" } },
      { title: { en: "Midday", hi: "दोपहर" }, text: { en: "Lunch and rest", hi: "लंच और आराम" } },
      { title: { en: "Afternoon", hi: "दोपहर बाद" }, text: { en: "Guided practice — chakra, kundalini, astral", hi: "Guided अभ्यास — चक्र, कुंडलिनी, astral" } },
      { title: { en: "Evening", hi: "शाम" }, text: { en: "Tratak and meditation", hi: "त्राटक और ध्यान" } },
      { title: { en: "Night", hi: "रात" }, text: { en: "A simple dinner, then silence", hi: "सादा खाना, फिर मौन" } },
    ],
    note: { en: "The shape of each day. Exact timings are shared before the retreat.", hi: "हर दिन का ढाँचा। सही समय रिट्रीट से पहले बताया जाता है।" },
  },
  kitchen: {
    heading: { en: "The kitchen", hi: "रसोई" },
    text: { en: "Fruit and juice, salad and khichdi — simple, sattvic food that keeps the body light for practice.", hi: "फल और जूस, सलाद और खिचड़ी — सादा, सात्विक खाना, जो अभ्यास के लिए शरीर को हल्का रखता है।" },
    items: [
      { en: "Fruit and juice", hi: "फल और जूस" },
      { en: "Salad", hi: "सलाद" },
      { en: "Khichdi", hi: "खिचड़ी" },
    ],
  },
  whoFor: {
    heading: { en: "Who it's for", hi: "यह किसके लिए है" },
    lines: [
      { en: "People who meditate and want days of deep practice, away from the city.", hi: "जो ध्यान करते हैं और शहर से दूर गहरे अभ्यास के कुछ दिन चाहते हैं।" },
      { en: "Those who did the Intuition Lab or the 21 days and want to go further.", hi: "जिन्होंने Intuition Lab या 21 दिन किए हैं और आगे जाना चाहते हैं।" },
      { en: "Anyone ready to give a few days fully to practice, in a small group.", hi: "जो एक छोटे समूह में कुछ दिन पूरी तरह अभ्यास को देने के लिए तैयार हैं।" },
    ],
  },
  safety: {
    en: "Residential practice is deep. If you have a psychiatric or heart condition, epilepsy, or are pregnant, speak to your doctor first and tell us on WhatsApp before you book.",
    hi: "Residential अभ्यास गहरा होता है। अगर आपको मानसिक या दिल की कोई स्थिति, मिर्गी है, या आप गर्भवती हैं, तो पहले अपने डॉक्टर से बात करें और बुक करने से पहले हमें WhatsApp पर बताएँ।",
  },
  faq: [
    { q: { en: "How do I get there?", hi: "वहाँ कैसे पहुँचें?" }, a: { en: "The venue and travel details come on WhatsApp after booking.", hi: "Venue और यात्रा की जानकारी booking के बाद WhatsApp पर आती है।" } },
    { q: { en: "What should I bring?", hi: "क्या साथ लाना है?" }, a: { en: "Comfortable, loose clothes, a shawl or light jacket, a water bottle and any medicines you take. We share a full list before the retreat.", hi: "आरामदायक, ढीले कपड़े, एक शॉल या हल्की जैकेट, पानी की बोतल और आपकी दवाइयाँ। पूरी सूची रिट्रीट से पहले भेजी जाती है।" } },
    { q: { en: "Is stay and food included?", hi: "क्या रहना और खाना शामिल है?" }, a: { en: "Yes. The price includes your stay and all meals.", hi: "हाँ। कीमत में रहना और सारा खाना शामिल है।" } },
    // Owner's refund terms (v7).
    { q: { en: "What if I can't come after booking?", hi: "Booking के बाद न आ पाऊँ तो?" }, a: { en: "Your ₹5,000 booking is fully refundable up to 15 days before the retreat (Lonavala: by 20 December; Rishikesh: by 27 February). After that, you can move it to the next retreat. Refunds via WhatsApp, within 5 working days, to the same payment method.", hi: "₹5,000 की booking retreat से 15 दिन पहले तक पूरी तरह वापस (लोनावला: 20 दिसंबर तक; ऋषिकेश: 27 फ़रवरी तक)। उसके बाद आप उसे अगले retreat में ले जा सकते हैं। Refund WhatsApp पर मैसेज करने से, 5 कार्यदिवस में, उसी तरीके से जिससे भुगतान किया था।" } },
  ],
  final: {
    heading: { en: "Ten people. A few days. Go inward.", hi: "दस लोग। कुछ दिन। भीतर की यात्रा।" },
    line: { en: "Lonavala · [lonavala] · Rishikesh · [rishikesh]", hi: "लोनावला · [lonavala] · ऋषिकेश · [rishikesh]" },
  },
} as const;
