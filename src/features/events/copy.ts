import type { EventCopy } from './types'

// Owner's offer ladder (23 Nov 2026). Content rules: no cure/treat/heal/
// guarantee/100%/इलाज — skills, practice and experience only.

export const RISHIKESH_PATH = '/rishikesh-retreat'

/** Rishikesh residential retreat — arrive 14 March, training 15–18 March 2027, ₹30,000 (early bird ₹27,000 until 27 Feb) with stay, sattvic food and training. No venue name on the site (owner). */
export const RISHIKESH_COPY: EventCopy = {
  meta: {
    title: { en: 'Rishikesh Meditation Retreat, 14–18 March 2027 — with Dr. Kapil', hi: 'ऋषिकेश मेडिटेशन रिट्रीट, 14–18 मार्च 2027 — डॉ. कपिल के साथ' },
    description: {
      en: '4 days by the Ganga in Rishikesh: arrive 14 March, training 15–18 March 2027. Morning meditation, Kriya and pranayama, silence, satsang with Dr. Kapil. Stay, sattvic food and training included. ₹30,000, early bird ₹27,000.',
      hi: 'ऋषिकेश में गंगा किनारे 4 दिन: 14 मार्च को पहुँचना, 15–18 मार्च training। सुबह का मेडिटेशन, क्रिया और प्राणायाम, मौन, डॉ. कपिल के साथ सत्संग। रहना, सात्विक भोजन और training शामिल। ₹30,000, Early bird ₹27,000।',
    },
  },
  pill: { en: 'RESIDENTIAL RETREAT · 14–18 MARCH 2027', hi: 'रेजिडेंशियल रिट्रीट · 14–18 मार्च 2027' },
  h1: { en: '4 days of deep meditation by the Ganga, in Rishikesh', hi: 'ऋषिकेश में गंगा किनारे, 4 दिन का गहरा मेडिटेशन' },
  sub: {
    en: 'Step away from the phone and the noise. Meditate, breathe and rest in the Himalayan foothills with Dr. Kapil and a small group — stay, sattvic food and training included.',
    hi: 'फ़ोन और शोर से दूर। हिमालय की गोद में डॉ. कपिल और एक छोटे ग्रुप के साथ मेडिटेशन, साँस और आराम — रहना, सात्विक भोजन और training शामिल।',
  },
  facts: [
    { en: 'Arrive 14 March · training 15–18 March 2027', hi: '14 मार्च को पहुँचना · training 15–18 मार्च 2027' },
    { en: 'Rishikesh, by the Ganga', hi: 'ऋषिकेश, गंगा किनारे' },
    { en: 'Stay + sattvic food + training', hi: 'रहना + सात्विक भोजन + training' },
    { en: 'Small group', hi: 'छोटा ग्रुप' },
  ],
  priceLine: { en: '₹30,000 · stay, sattvic food and training included', hi: '₹30,000 · रहना, सात्विक भोजन और training शामिल' },
  retreatId: 'rishikesh',
  book: { en: 'Reserve my place', hi: 'मेरी जगह पक्की करें' },
  bookMessage: 'Hi Dr. Kapil, I want to reserve a place in the Rishikesh Retreat (arrive 14 March, training 15–18 March 2027).',
  forWhom: {
    heading: { en: 'Who it is for', hi: 'यह किसके लिए है' },
    items: [
      { en: 'Busy people who need a real break, not just a holiday', hi: 'व्यस्त लोग जिन्हें सिर्फ़ छुट्टी नहीं, असली ठहराव चाहिए' },
      { en: 'Meditators ready to go deeper with daily guided practice', hi: 'मेडिटेशन करने वाले जो रोज़ के गाइडेड अभ्यास से गहराई में जाना चाहते हैं' },
      { en: 'Those who finished an Online Retreat and want more', hi: 'जिन्होंने ऑनलाइन रिट्रीट किया है और आगे बढ़ना चाहते हैं' },
      { en: 'Anyone who wants to experience Rishikesh with a guide', hi: 'जो गाइड के साथ ऋषिकेश का अनुभव लेना चाहते हैं' },
    ],
  },
  plan: {
    heading: { en: 'Your days', hi: 'आपके दिन' },
    steps: [
      { title: { en: '14 March — Arrive and settle', hi: '14 मार्च — पहुँचना और ठहरना' }, line: { en: 'Check-in, opening circle, an evening meditation to slow down.', hi: 'चेक-इन, शुरुआती सर्कल, मन धीमा करने वाला शाम का मेडिटेशन।' } },
      { title: { en: '15–17 March — Breath, silence and depth', hi: '15–17 मार्च — साँस, मौन और गहराई' }, line: { en: 'Sunrise meditation, Kriya and pranayama, a silent walk by the Ganga, a half-day of silence, deep guided meditation and an evening satsang.', hi: 'सूर्योदय मेडिटेशन, क्रिया और प्राणायाम, गंगा किनारे मौन सैर, आधा दिन मौन, गहरा गाइडेड मेडिटेशन और शाम का सत्संग।' } },
      { title: { en: '18 March — Carry it home', hi: '18 मार्च — इसे घर ले जाना' }, line: { en: 'Your own daily routine, closing circle, departure after lunch.', hi: 'आपका अपना रोज़ का रूटीन, समापन सर्कल, दोपहर के खाने के बाद विदाई।' } },
    ],
  },
  price: {
    title: { en: 'Rishikesh Retreat · 14–18 March 2027', hi: 'ऋषिकेश रिट्रीट · 14–18 मार्च 2027' },
    amount: '₹30,000',
    sub: { en: 'per person · stay, sattvic food and training included', hi: 'प्रति व्यक्ति · रहना, सात्विक भोजन और training शामिल' },
    included: [
      { en: 'Stay', hi: 'रहना' },
      { en: 'Sattvic food', hi: 'सात्विक भोजन' },
      { en: 'Training', hi: 'Training' },
      { en: 'Small group', hi: 'छोटा ग्रुप' },
    ],
    note: { en: 'Travel to Rishikesh is not included. Places are limited — reserve on WhatsApp and we will share the full details.', hi: 'ऋषिकेश तक आने-जाने का ख़र्च शामिल नहीं। जगह सीमित है — WhatsApp पर पक्की कीजिए, हम पूरी जानकारी भेजेंगे।' },
  },
  faqHeading: { en: 'Questions', hi: 'सवाल' },
  faq: [
    { q: { en: 'Do I need meditation experience?', hi: 'क्या मेडिटेशन का अनुभव चाहिए?' }, a: { en: 'No. Every session is guided; beginners are welcome.', hi: 'नहीं। हर सेशन गाइडेड है; शुरुआत करने वाले भी आ सकते हैं।' } },
    { q: { en: 'What is included in the fee?', hi: 'फ़ीस में क्या शामिल है?' }, a: { en: 'Your stay, sattvic food and the training. Travel to Rishikesh is not included.', hi: 'रहना, सात्विक भोजन और training। ऋषिकेश तक आने-जाने का ख़र्च शामिल नहीं।' } },
    { q: { en: 'What is the early bird?', hi: 'Early bird क्या है?' }, a: { en: 'The fee is ₹30,000. Book up to 15 days before arrival (by 27 February) and it is ₹27,000. After that it is ₹30,000.', hi: 'फ़ीस ₹30,000 है। आने की तारीख़ से 15 दिन पहले तक (27 फ़रवरी तक) book करने पर ₹27,000। उसके बाद ₹30,000।' } },
    { q: { en: 'Where exactly is it?', hi: 'जगह ठीक कहाँ है?' }, a: { en: 'In Rishikesh, close to the Ganga. The full address is shared with you after you reserve.', hi: 'ऋषिकेश में, गंगा के पास। पूरा पता जगह पक्की होने के बाद भेजा जाता है।' } },
    { q: { en: 'What language is it in?', hi: 'किस भाषा में है?' }, a: { en: 'Simple Hindi and English.', hi: 'आसान हिंदी और अंग्रेज़ी।' } },
  ],
  finalHeading: { en: '4 days that stay with you for years.', hi: '4 दिन जो सालों तक आपके साथ रहें।' },
  heroImage: '/gallery/retreats/rishikesh-ganga-group.jpg',
  photos: {
    heading: { en: 'From our earlier retreats', hi: 'हमारे पिछले रिट्रीट से' },
    sub: { en: 'Mornings by the Ganga, yoga under the sky, deep meditation together.', hi: 'गंगा किनारे सुबह, खुले आसमान के नीचे योग, साथ में गहरा मेडिटेशन।' },
    items: [
      { src: '/gallery/retreats/rishikesh-ganga-group.jpg', alt: { en: 'Retreat group with Dr. Kapil on the banks of the Ganga', hi: 'गंगा किनारे डॉ. कपिल के साथ रिट्रीट ग्रुप' } },
      { src: '/gallery/retreats/retreat-meditation-hall.jpg', alt: { en: 'Guided meditation in the retreat hall', hi: 'रिट्रीट हॉल में गाइडेड मेडिटेशन' } },
      { src: '/gallery/retreats/rishikesh-rooftop-yoga.jpg', alt: { en: 'Morning yoga on the rooftop', hi: 'छत पर सुबह का योग' } },
      { src: '/gallery/retreats/rishikesh-ganga-morning.jpg', alt: { en: 'Morning by the Ganga in Rishikesh', hi: 'ऋषिकेश में गंगा किनारे सुबह' } },
      { src: '/gallery/retreats/retreat-hall-session.jpg', alt: { en: 'A session in the retreat hall', hi: 'रिट्रीट हॉल में एक सेशन' } },
      { src: '/gallery/retreats/meditation-with-monk.jpg', alt: { en: 'Dr. Kapil with a meditating monk', hi: 'ध्यान में बैठे एक साधु के साथ डॉ. कपिल' } },
    ],
  },
  disclaimer: { en: 'This is a meditation retreat, not a substitute for medical or psychological treatment.', hi: 'यह मेडिटेशन रिट्रीट है, चिकित्सा या मनोवैज्ञानिक उपचार का विकल्प नहीं।' },
}
