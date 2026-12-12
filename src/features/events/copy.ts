import type { EventCopy } from './types'

// Owner's offer ladder (23 Nov 2026). Content rules: no cure/treat/heal/
// guarantee/100%/इलाज — skills, practice and experience only.

export const RISHIKESH_PATH = '/rishikesh-retreat'

/** Rishikesh residential retreat — 26–29 March 2027, ₹24,999 with stay and food. No venue name on the site (owner). */
export const RISHIKESH_COPY: EventCopy = {
  meta: {
    title: { en: 'Rishikesh Meditation Retreat, 26–29 March 2027 — with Dr. Kapil | ₹24,999', hi: 'ऋषिकेश मेडिटेशन रिट्रीट, 26–29 मार्च 2027 — डॉ. कपिल के साथ | ₹24,999' },
    description: {
      en: '4 days by the Ganga in Rishikesh: morning meditation, Kriya and pranayama, silence, satsang with Dr. Kapil. Stay and food included. ₹24,999. Small group.',
      hi: 'ऋषिकेश में गंगा किनारे 4 दिन: सुबह का मेडिटेशन, क्रिया और प्राणायाम, मौन, डॉ. कपिल के साथ सत्संग। रहना और खाना शामिल। ₹24,999। छोटा ग्रुप।',
    },
  },
  pill: { en: 'RESIDENTIAL RETREAT · 26–29 MARCH 2027', hi: 'रेजिडेंशियल रिट्रीट · 26–29 मार्च 2027' },
  h1: { en: '4 days of deep meditation by the Ganga, in Rishikesh', hi: 'ऋषिकेश में गंगा किनारे, 4 दिन का गहरा मेडिटेशन' },
  sub: {
    en: 'Step away from the phone and the noise. Meditate, breathe and rest in the Himalayan foothills with Dr. Kapil and a small group — stay and food included.',
    hi: 'फ़ोन और शोर से दूर। हिमालय की गोद में डॉ. कपिल और एक छोटे ग्रुप के साथ मेडिटेशन, साँस और आराम — रहना और खाना शामिल।',
  },
  facts: [
    { en: '26–29 March 2027', hi: '26–29 मार्च 2027' },
    { en: 'Rishikesh, by the Ganga', hi: 'ऋषिकेश, गंगा किनारे' },
    { en: 'Stay + all meals', hi: 'रहना + सारा खाना' },
    { en: 'Small group', hi: 'छोटा ग्रुप' },
  ],
  priceLine: { en: '₹24,999 · stay and food included', hi: '₹24,999 · रहना और खाना शामिल' },
  book: { en: 'Reserve my place', hi: 'मेरी जगह पक्की करें' },
  bookMessage: 'Hi Dr. Kapil, I want to reserve a place in the Rishikesh Retreat (26–29 March 2027, ₹24,999).',
  forWhom: {
    heading: { en: 'Who it is for', hi: 'यह किसके लिए है' },
    items: [
      { en: 'Busy people who need a real break, not just a holiday', hi: 'व्यस्त लोग जिन्हें सिर्फ़ छुट्टी नहीं, असली ठहराव चाहिए' },
      { en: 'Meditators ready to go deeper with daily guided practice', hi: 'मेडिटेशन करने वाले जो रोज़ के गाइडेड अभ्यास से गहराई में जाना चाहते हैं' },
      { en: 'Those who finished the 21-Day Online Retreat and want more', hi: 'जिन्होंने 21 दिन का ऑनलाइन रिट्रीट किया है और आगे बढ़ना चाहते हैं' },
      { en: 'Anyone who wants to experience Rishikesh with a guide', hi: 'जो गाइड के साथ ऋषिकेश का अनुभव लेना चाहते हैं' },
    ],
  },
  plan: {
    heading: { en: 'Your 4 days', hi: 'आपके 4 दिन' },
    steps: [
      { title: { en: 'Day 1 — Arrive and settle', hi: 'दिन 1 — पहुँचना और ठहरना' }, line: { en: 'Check-in, opening circle, an evening meditation to slow down.', hi: 'चेक-इन, शुरुआती सर्कल, मन धीमा करने वाला शाम का मेडिटेशन।' } },
      { title: { en: 'Day 2 — Breath and body', hi: 'दिन 2 — साँस और शरीर' }, line: { en: 'Sunrise meditation, Kriya and pranayama, a silent walk by the Ganga.', hi: 'सूर्योदय मेडिटेशन, क्रिया और प्राणायाम, गंगा किनारे मौन सैर।' } },
      { title: { en: 'Day 3 — Silence and depth', hi: 'दिन 3 — मौन और गहराई' }, line: { en: 'A half-day of silence, deep guided meditation and an evening satsang.', hi: 'आधा दिन मौन, गहरा गाइडेड मेडिटेशन और शाम का सत्संग।' } },
      { title: { en: 'Day 4 — Carry it home', hi: 'दिन 4 — इसे घर ले जाना' }, line: { en: 'Your own daily routine, closing circle, departure after lunch.', hi: 'आपका अपना रोज़ का रूटीन, समापन सर्कल, दोपहर के खाने के बाद विदाई।' } },
    ],
  },
  price: {
    title: { en: 'Rishikesh Retreat · 26–29 March 2027', hi: 'ऋषिकेश रिट्रीट · 26–29 मार्च 2027' },
    amount: '₹24,999',
    sub: { en: 'per person · stay and food included', hi: 'प्रति व्यक्ति · रहना और खाना शामिल' },
    included: [
      { en: '3 nights stay', hi: '3 रात रहना' },
      { en: 'All meals', hi: 'सारा खाना' },
      { en: 'All sessions', hi: 'सारे सेशन' },
      { en: 'Small group', hi: 'छोटा ग्रुप' },
    ],
    note: { en: 'Travel to Rishikesh is not included. Places are limited — reserve on WhatsApp and we will share the full details.', hi: 'ऋषिकेश तक आने-जाने का ख़र्च शामिल नहीं। जगह सीमित है — WhatsApp पर पक्की कीजिए, हम पूरी जानकारी भेजेंगे।' },
  },
  faqHeading: { en: 'Questions', hi: 'सवाल' },
  faq: [
    { q: { en: 'Do I need meditation experience?', hi: 'क्या मेडिटेशन का अनुभव चाहिए?' }, a: { en: 'No. Every session is guided; beginners are welcome.', hi: 'नहीं। हर सेशन गाइडेड है; शुरुआत करने वाले भी आ सकते हैं।' } },
    { q: { en: 'What is included in ₹24,999?', hi: '₹24,999 में क्या शामिल है?' }, a: { en: 'Your stay for 3 nights, all meals and all sessions. Travel to Rishikesh is not included.', hi: '3 रात रहना, सारा खाना और सारे सेशन। ऋषिकेश तक आने-जाने का ख़र्च शामिल नहीं।' } },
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
