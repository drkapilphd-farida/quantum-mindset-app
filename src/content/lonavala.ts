// /retreats/lonavala (English) and /hi/retreats/lonavala (Hindi): the Lonavala residential retreat ads page.
// Dates and fee come from src/config/residentialRetreats.ts. Owner's rules (Dec 2026): no venue name and no
// photo of a venue (none is given); the form takes a name and a WhatsApp number and no payment.

type Bi = { en: string; hi: string }

export const LONAVALA_PATH = { en: '/retreats/lonavala', hi: '/hi/retreats/lonavala' } as const

export const lonavala = {
  meta: {
    title: { en: 'Lonavala Meditation Retreat, 19–23 January 2027 | Dr. Kapil Dev Sharma', hi: 'लोनावला मेडिटेशन रिट्रीट, 19–23 जनवरी 2027 | Dr. Kapil Dev Sharma' } satisfies Bi,
  },
  hero: {
    pill: { en: 'RESIDENTIAL RETREAT · 19–23 JANUARY 2027', hi: 'रेजिडेंशियल रिट्रीट · 19–23 जनवरी 2027' } satisfies Bi,
    h1: { en: 'Lonavala Retreat: 4 days of meditation training with Dr. Kapil', hi: 'लोनावला रिट्रीट: Dr. Kapil के साथ 4 दिन की meditation training' } satisfies Bi,
    sub: { en: 'A residential retreat, in person. Stay, sattvic food and training are included.', hi: 'आमने-सामने का residential retreat। रहना, सात्विक भोजन और training शामिल।' } satisfies Bi,
    cta: { en: 'Book your seat', hi: 'Book your seat' } satisfies Bi,
    photo: '/dr-kapil-real.jpg',
    photoAlt: { en: 'Dr. Kapil Dev Sharma, meditation and mind-training teacher', hi: 'Dr. Kapil Dev Sharma, meditation और mind training के शिक्षक' } satisfies Bi,
  },
  dates: {
    title: { en: 'Dates', hi: 'तारीख़ें' } satisfies Bi,
    arriveLabel: { en: 'Arrive', hi: 'पहुँचना' } satisfies Bi,
    trainingLabel: { en: 'Training', hi: 'Training' } satisfies Bi,
  },
  fee: {
    title: { en: 'Fee', hi: 'फ़ीस' } satisfies Bi,
    per: { en: 'per person', hi: 'प्रति व्यक्ति' } satisfies Bi,
  },
  included: {
    title: { en: "What's included", hi: 'क्या शामिल है' } satisfies Bi,
    items: [
      { en: 'Stay', hi: 'रहना' },
      { en: 'Sattvic food', hi: 'सात्विक भोजन' },
      { en: 'Training with Dr. Kapil', hi: 'Dr. Kapil के साथ training' },
    ] satisfies Bi[],
  },
  faq: {
    title: { en: 'FAQ', hi: 'अक्सर पूछे जाने वाले सवाल' } satisfies Bi,
    items: [
      {
        q: { en: 'How do I book?', hi: 'कैसे book करें?' },
        a: { en: 'Fill in your name and WhatsApp number on this page. We will message you on WhatsApp with the next steps. Nothing is paid on this page.', hi: 'इस page पर अपना नाम और WhatsApp नंबर भरिए। अगले steps हम आपको WhatsApp पर भेजेंगे। इस page पर कोई payment नहीं होता।' },
      },
      {
        q: { en: 'What is included in the fee?', hi: 'फ़ीस में क्या शामिल है?' },
        a: { en: 'Your stay, sattvic food and the training. Travel is not included.', hi: 'रहना, सात्विक भोजन और training। आने-जाने का ख़र्च शामिल नहीं।' },
      },
      {
        q: { en: 'What is the early bird?', hi: 'Early bird क्या है?' },
        a: { en: 'The fee is ₹30,000. Book up to 15 days before arrival (by 4 January) and it is ₹27,000. After that it is ₹30,000.', hi: 'फ़ीस ₹30,000 है। आने की तारीख़ से 15 दिन पहले तक (4 जनवरी तक) book करने पर ₹27,000। उसके बाद ₹30,000।' },
      },
      {
        q: { en: 'When is it?', hi: 'कब है?' },
        a: { en: 'Arrive on 19 January 2027. Training runs 20–23 January 2027.', hi: '19 जनवरी 2027 को पहुँचना। Training 20–23 जनवरी 2027।' },
      },
    ] satisfies { q: Bi; a: Bi }[],
  },
  form: {
    title: { en: 'Book your seat', hi: 'Book your seat' } satisfies Bi,
    sub: { en: 'Your name and WhatsApp number. No payment on this page.', hi: 'आपका नाम और WhatsApp नंबर। इस page पर कोई payment नहीं।' } satisfies Bi,
    name: { en: 'Your name', hi: 'आपका नाम' } satisfies Bi,
    phone: { en: 'WhatsApp number', hi: 'WhatsApp नंबर' } satisfies Bi,
    phoneHint: { en: '10-digit mobile number', hi: '10 अंकों का मोबाइल नंबर' } satisfies Bi,
    submit: { en: 'Book your seat', hi: 'Book your seat' } satisfies Bi,
    sending: { en: 'Sending…', hi: 'भेज रहे हैं…' } satisfies Bi,
    doneTitle: { en: 'Your seat request is received.', hi: 'आपकी seat की request मिल गई है।' } satisfies Bi,
    doneText: { en: "We'll message you on WhatsApp with the next steps.", hi: 'अगले steps हम आपको WhatsApp पर भेजेंगे।' } satisfies Bi,
    doneWhatsApp: { en: 'Message us on WhatsApp', hi: 'WhatsApp पर message करें' } satisfies Bi,
    errors: {
      name: { en: 'Please enter your name.', hi: 'कृपया अपना नाम लिखिए।' },
      phone: { en: 'Please enter a valid 10-digit WhatsApp number.', hi: 'कृपया 10 अंकों का सही WhatsApp नंबर लिखिए।' },
      generic: { en: 'Something went wrong. Please try again.', hi: 'कुछ गड़बड़ हो गई। कृपया फिर से कोशिश कीजिए।' },
    },
  },
  waMessage: 'Hi Dr. Kapil, I want to know more about the Lonavala Retreat (arrive 19 January, training 20–23 January 2027).',
  sticky: { label: { en: 'Lonavala · 19–23 Jan', hi: 'लोनावला · 19–23 जन.' } satisfies Bi },
  reviewsTitle: { en: 'What participants say', hi: 'Participants की ज़ुबानी' } satisfies Bi,
} as const
