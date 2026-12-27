// /programs/quantum-speed-reading: every word on the page, Hindi only. Owner copy (Dec 2026).
// One offer: Quantum Speed Reading · ₹9,999 · 30 दिन · 7 Live classes · 30 दिन app practice.
// Rules (guarded by qsrPage.test.ts): no other price, no "upgrade", no "Sharp Brain", no "free" /
// "मुफ़्त" / "निःशुल्क", no invented numbers or results; the EEG video is a demo, not a medical test.

export const QSR_PATH = '/programs/quantum-speed-reading'
/** Saturday–Sunday 11 AM, IST. The first date is the batch the checkout books. */
export const QSR_CLASS_DATES_ISO = ['2027-01-09', '2027-01-10', '2027-01-16', '2027-01-17', '2027-01-23', '2027-01-24', '2027-01-30'] as const
export const QSR_PRICE_LABEL = '₹9,999'
export const QSR_WA_MESSAGE = 'Quantum Speed Reading'

export const qsrMeta = {
  title: 'Quantum Speed Reading · 30 दिन · 7 Live classes | Dr. Kapil Dev Sharma',
  description:
    'पढ़िए तेज़, समझिए गहरा, याद रखिए लंबे समय तक। 8 साल से हर उम्र के लिए: 7 Live classes और 30 दिन की app practice। ₹9,999। शनिवार-रविवार सुबह 11 बजे, 9 जनवरी से।',
}

/** short: a vertical (YouTube Shorts) video, shown in a 9:16 box so only the picture itself shows, never the blurry side bars. */
export type QsrVideo = { id: string; title: string; short: boolean }

export const qsr = {
  ui: {
    skip: 'सीधे पेज पर जाइए',
    whatsappLabel: 'WhatsApp पर बात कीजिए',
    play: 'वीडियो चलाइए',
    join: '₹9,999 में जुड़ें',
    stickyLabel: '₹9,999',
    stickyButton: 'जुड़ें',
    payNote: 'सुरक्षित Razorpay भुगतान',
  },
  hero: {
    h1: 'पढ़िए तेज़, समझिए गहरा, याद रखिए लंबे समय तक।',
    ages: '8 साल से हर उम्र',
    batch: 'शनिवार-रविवार · सुबह 11 बजे · 9 जनवरी से',
    small: '30 दिन · 7 Live classes · 30 दिन app practice',
    photoAlt: 'Dr. Kapil Dev Sharma अपनी workshop में, ध्यान करते प्रतिभागियों के साथ',
  },
  videosFirst: {
    title: 'उन्हीं से सुनिए, जिन्होंने सीखा',
    items: [
      { id: 'AHaffaoTuWM', title: 'Student का अनुभव: Focus, पढ़ना और सीखना', short: false },
      { id: 'R2icA1-gbTY', title: 'Student ने मेडिटेशन की किताब की तकनीकें समझाईं', short: true },
      { id: 'RX7t26jYNUg', title: 'Student ने Chakra Bible की बातें समझाईं', short: true },
    ],
  },
  pain: {
    title: 'क्या आपके साथ भी ऐसा होता है?',
    items: ['जो पढ़ते हैं, वह थोड़ी देर में भूल जाते हैं।', 'पढ़ते समय ध्यान इधर-उधर भटकता है।', 'किताबें ज़्यादा हैं, समय कम है।'],
    note: 'यह आपकी कमी नहीं है। पढ़ने का तरीक़ा सीखा जा सकता है।',
  },
  strengths: {
    title: 'चार ताक़तें, एक प्रोग्राम में',
    items: [
      { icon: '🧠', title: 'Right Brain Activation & Focus', text: 'आँखें और ध्यान स्थिर करना, और दाएँ दिमाग़ की कल्पना शक्ति को जगाना।' },
      { icon: '🏛️', title: 'Memory', text: 'चित्र, कहानी और Memory Palace से पढ़ा हुआ याद रखना।' },
      { icon: '⚡', title: 'Speed Reading', text: 'हर शब्द मन में बोले बिना पढ़ना, ताकि पढ़ना तेज़ हो और समझ बनी रहे।' },
      { icon: '📖', title: 'Flip Reading', text: 'किताब के पन्ने पलटते हुए पढ़ने और समझने का अभ्यास।' },
    ],
  },
  app: {
    title: 'App का नया रूप',
    lead: 'क्लास के साथ रोज़ की practice, और आपकी अपनी शुरुआत और अपना नतीजा।',
    steps: [
      { n: 'Day 1', title: 'पहला टेस्ट', text: 'अपनी पढ़ने की गति और समझ की शुरुआत नापिए।' },
      { n: 'रोज़', title: '10–15 मिनट', text: 'हर दिन app में छोटी practice।' },
      { n: 'Day 30', title: 'दूसरा टेस्ट', text: 'वही टेस्ट फिर से। अपना बदलाव ख़ुद देखिए।' },
      { n: 'अंत में', title: 'Certificate', text: 'Day 30 पूरा करने पर आपका पूर्णता प्रमाणपत्र।' },
    ],
    screensTitle: 'रोज़ की practice में ऐसी screens',
    screens: [
      { src: '/assets/sharp-brain/app/reading-phrase-reading.webp', alt: 'App की Reading practice screen', caption: 'Reading' },
      { src: '/assets/sharp-brain/app/memory-dot-memory-grid.webp', alt: 'App की Memory practice screen', caption: 'Memory' },
      { src: '/assets/sharp-brain/app/focus-color-word-sync.webp', alt: 'App की Focus practice screen', caption: 'Focus' },
      { src: '/assets/sharp-brain/app/visual-sensory-imagery-builder.webp', alt: 'App की Visualisation practice screen', caption: 'Visualisation' },
      { src: '/assets/sharp-brain/app/calm-breath-balance.webp', alt: 'App की Breath practice screen', caption: 'Calm' },
    ],
  },
  classes: {
    title: '7 Live classes: आपका 30 दिन का सफ़र',
    note: 'Zoom पर Live · शनिवार-रविवार सुबह 11 बजे · कोई क्लास छूट जाए तो recording देखिए।',
    items: [
      { date: '9 जनवरी', day: 'शनिवार', title: 'शुरुआत', text: 'आपका Day 1 टेस्ट और 30 दिन की योजना' },
      { date: '10 जनवरी', day: 'रविवार', title: 'आँखें और Focus', text: 'स्थिर आँखें, स्थिर ध्यान' },
      { date: '16 जनवरी', day: 'शनिवार', title: 'अंदर की आवाज़', text: 'हर शब्द बोले बिना पढ़ना' },
      { date: '17 जनवरी', day: 'रविवार', title: 'याद रखने की तरकीबें', text: 'चित्र, कहानी, Memory Palace' },
      { date: '23 जनवरी', day: 'शनिवार', title: 'Visualise', text: 'मन में देखिए, याद रखिए' },
      { date: '24 जनवरी', day: 'रविवार', title: 'इस्तेमाल कीजिए', text: 'पढ़ाई, revision और काम में' },
      { date: '30 जनवरी', day: 'शनिवार', title: 'Day 30 नतीजा', text: 'दोबारा टेस्ट, certificate, आगे की योजना' },
    ],
  },
  who: {
    title: 'यह किसके लिए है?',
    items: [
      { icon: '🧒', title: 'बच्चे (8 साल से)', text: 'ध्यान, याददाश्त और पढ़ने की अच्छी आदत बनाने के लिए।' },
      { icon: '🎓', title: 'Students', text: 'स्कूल, कॉलेज और परीक्षा की पढ़ाई को हल्का और पक्का बनाने के लिए।' },
      { icon: '💼', title: 'काम करने वाले लोग', text: 'रिपोर्ट, ईमेल और किताबें कम समय में पढ़ने और याद रखने के लिए।' },
      { icon: '🌿', title: 'बड़े-बुज़ुर्ग', text: 'ध्यान और याददाश्त को सक्रिय रखने के लिए, आराम से अपनी गति से।' },
    ],
  },
  videosMore: {
    title: 'और विद्यार्थियों के अनुभव',
    items: [
      { id: 'FLWCuByEXL4', title: 'बच्चे ने Harry Potter की कहानी याद से सुनाई', short: true },
      { id: 'WCt_kzlmdj8', title: 'Student ने जंगल की एक साहसिक कहानी सुनाई', short: true },
      { id: 'FyOm01mfBf0', title: 'Student ने Monster story book की कहानी सुनाई', short: true },
      { id: '1pvc5yHgJGU', title: 'कोलकाता के student ने कहानी की किताब सुनाई', short: true },
    ],
  },
  eeg: {
    title: 'दिमाग़ का ध्यान, EEG पर Live',
    id: 'noVPcufo8q0',
    short: true,
    videoTitle: 'EEG पर Live Brain Focus',
    note: 'यह demo है, medical test नहीं।',
  },
  podcast: {
    title: 'Podcast: दिमाग़ की छिपी क्षमता',
    id: 'tOh0g5B0zqc',
    short: false,
    videoTitle: 'Podcast: दिमाग़ की छिपी क्षमता, मिथक और विज्ञान',
  },
  trainer: {
    title: 'आपके Trainer',
    photoAlt: 'Dr. Kapil Dev Sharma',
    text: '15 साल प्रोफ़ेसर, PhD, 500+ workshops। 2014 से 10,000+ लोग उनके साथ सीख चुके हैं।',
  },
  offer: {
    title: 'Quantum Speed Reading',
    price: '₹9,999',
    line: '30 दिन · 7 Live classes · 30 दिन app practice',
    items: [
      '7 Live classes, Zoom पर, शनिवार-रविवार सुबह 11 बजे',
      '30 दिन की app practice, रोज़ 10–15 मिनट',
      'Day 1 और Day 30 का टेस्ट, अपना बदलाव ख़ुद देखिए',
      'Day 30 पूरा करने पर Certificate',
      '8 साल से हर उम्र के लिए',
    ],
    batch: 'अगला batch: 9, 10, 16, 17, 23, 24 और 30 जनवरी',
  },
  guarantee: {
    title: 'पहले 2 Live classes देखिए, फिर तय कीजिए',
    text: 'पहली 2 Live classes में शामिल होइए। अगर आपको ठीक न लगे, तो तीसरी class से पहले हमें WhatsApp कर दीजिए। आपके पूरे पैसे वापस।',
    wa: 'WhatsApp करें',
    waMessage: 'Quantum Speed Reading: refund के बारे में',
  },
  faq: {
    title: 'अक्सर पूछे जाने वाले सवाल',
    items: [
      { q: 'कौन जुड़ सकता है?', a: '8 साल से किसी भी उम्र का व्यक्ति। बच्चे, students, काम करने वाले लोग और बड़े-बुज़ुर्ग।' },
      { q: 'Classes कब होती हैं?', a: 'शनिवार और रविवार, सुबह 11 बजे, Zoom पर Live। तारीख़ें: 9, 10, 16, 17, 23, 24 और 30 जनवरी।' },
      { q: 'कोई class छूट जाए तो?', a: 'Recording देख सकते हैं।' },
      { q: 'रोज़ कितना समय देना होगा?', a: 'App में रोज़ 10–15 मिनट की practice, 30 दिन तक।' },
      { q: 'फ़ीस कितनी है?', a: '₹9,999, एक बार। इसमें 7 Live classes और 30 दिन की app practice शामिल है।' },
      { q: 'अगर मुझे पसंद न आए?', a: 'पहली 2 Live classes में शामिल होइए। तीसरी class से पहले WhatsApp कर दीजिए, तो पूरे पैसे वापस।' },
      { q: 'क्या certificate मिलता है?', a: 'हाँ। Day 30 पूरा करने पर आपका पूर्णता प्रमाणपत्र app में मिलता है।' },
      { q: 'EEG वाला वीडियो क्या है?', a: 'वह एक demo है, जिसमें EEG पर ध्यान (focus) का संकेत दिखता है। यह medical test नहीं है।' },
    ],
  },
  final: { title: 'अपने पढ़ने का तरीक़ा बदलिए। 9 जनवरी से शुरू कीजिए।' },
  legal: { privacy: 'Privacy', refund: 'Refund policy', terms: 'Terms', copyright: '© Mind Ur Mind · Dr. Kapil Dev Sharma' },
  join: {
    title: '₹9,999 में जुड़ें',
    sub: 'Quantum Speed Reading · 30 दिन · 7 Live classes',
    email: 'आपका Email',
    name: 'आपका नाम (वैकल्पिक)',
    submit: 'आगे बढ़ें और भुगतान करें',
    pending: 'कृपया रुकिए…',
    close: 'बंद करें',
    why: 'इसी Email से आपका app login बनेगा।',
    errors: {
      invalid_email: 'कृपया सही Email लिखिए।',
      batch_closed: 'इस batch में जुड़ना बंद हो गया है। नए batch के लिए WhatsApp कीजिए।',
      unavailable: 'अभी भुगतान लिंक नहीं बन सका। कृपया थोड़ी देर बाद कोशिश कीजिए या WhatsApp कीजिए।',
      rate_limited: 'बहुत बार कोशिश हुई। कृपया एक मिनट रुककर फिर कोशिश कीजिए।',
    },
  },
} as const
