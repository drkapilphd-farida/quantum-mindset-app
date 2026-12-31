// /programs/quantum-speed-reading: every Hindi word on the page (English: qsrPage.en.ts). Owner copy (Dec 2026, redesign).
// One offer: Quantum Speed Reading · ₹9,999 · 30 दिन · 7 Live classes · 30 दिन app practice.
// Rules (guarded by qsrPage.test.ts): no other price, no "upgrade", no "Sharp Brain", no "free" /
// "मुफ़्त" / "निःशुल्क", no invented numbers or results, never "science proved Flip Reading";
// the EEG video is a demo, not a medical test.

export const QSR_PATH = '/programs/quantum-speed-reading'
/** The same page in English (wording: qsrPage.en.ts). The Hindi page keeps the main address: ads and WhatsApp links open it. */
export const QSR_PATH_EN = '/programs/quantum-speed-reading/en'
export type QsrLang = 'hi' | 'en'
export const qsrHref = (lang: QsrLang, hash = ''): string => `${lang === 'en' ? QSR_PATH_EN : QSR_PATH}${hash}`
/** Saturday–Sunday 11 AM, IST. The first date is the batch the checkout books. */
export const QSR_CLASS_DATES_ISO = ['2027-01-09', '2027-01-10', '2027-01-16', '2027-01-17', '2027-01-23', '2027-01-24', '2027-01-30'] as const
export const QSR_PRICE_LABEL = '₹9,999'
export const QSR_WA_MESSAGE = 'Quantum Speed Reading'

export const qsrMeta = {
  title: 'Quantum Speed Reading: पन्ने पलटिए, पढ़िए, सुनाइए | Dr. Kapil Dev Sharma',
  description:
    'पन्ने पलटिए। पढ़िए। और अपने शब्दों में सुनाइए। Flip Reading, 8 साल से हर उम्र के लिए: 7 Live classes और 30 दिन की app practice। ₹9,999। शनिवार-रविवार सुबह 11 बजे, 9 जनवरी से।',
}

/** short: a vertical (YouTube Shorts) video: a full 9:16 box, never white bars. */
export type QsrVideo = { id: string; title: string; short: boolean; /** Which YouTube frame to show (hq1/hq2/hq3); the cleanest one. Default 2. */ frame?: 1 | 2 | 3; /** Zoom in on the top of the frame (crops a watermark at the bottom). */ zoomTop?: boolean }

export const qsr = {
  ui: {
    skip: 'सीधे पेज पर जाइए',
    whatsappLabel: 'WhatsApp पर बात कीजिए',
    play: 'वीडियो चलाइए',
    join: '₹9,999 में जुड़ें',
    stickyLabel: '₹9,999',
    stickyButton: 'जुड़ें',
    payNote: 'सुरक्षित Razorpay भुगतान',
    classWord: 'क्लास',
    classTime: 'सुबह 11 बजे',
  },
  hero: {
    h1: 'पन्ने पलटिए। पढ़िए। और अपने शब्दों में सुनाइए।',
    line: 'लक्ष्य: 2 घंटे में एक किताब | Flip Reading · 8 साल से हर उम्र',
    batch: 'शनिवार-रविवार · सुबह 11 बजे · 9 जनवरी से',
    small: '30 दिन · 7 Live classes · 30 दिन app practice',
    video: { id: 'FLWCuByEXL4', title: 'बच्चे ने Harry Potter की कहानी अपने शब्दों में सुनाई', short: true },
  },
  watch: {
    title: 'ख़ुद देखिए',
    lead: 'बच्चे और बड़े, किताब पढ़ने के बाद अपने शब्दों में कहानी सुनाते हुए।',
    wide: { id: 'AHaffaoTuWM', title: 'Student का अनुभव: Focus, पढ़ना और सीखना', short: false },
    items: [
      { id: 'WCt_kzlmdj8', title: 'Student ने जंगल की एक साहसिक कहानी सुनाई', short: true, zoomTop: true },
      { id: 'FyOm01mfBf0', title: 'Student ने Monster story book की कहानी सुनाई', short: true },
      { id: '1pvc5yHgJGU', title: 'कोलकाता के student ने कहानी की किताब सुनाई', short: true },
      { id: 'R2icA1-gbTY', title: 'Student ने मेडिटेशन की किताब की तकनीकें समझाईं', short: true, frame: 3 },
      { id: 'RX7t26jYNUg', title: 'Student ने Chakra Bible की बातें समझाईं', short: true },
    ],
    note: 'हर व्यक्ति का नतीजा उम्र, किताब और अभ्यास पर निर्भर है।',
  },
  demo: {
    heroLink: 'पहले 1 मिनट ख़ुद आज़माइए',
    title: 'अब ख़ुद कीजिए: 1\u00a0मिनट में एक छोटी किताब',
    lead: 'पूरी किताब कुछ ही सेकंड में पलटिए। फिर देखिए, कौन से शब्द आपके साथ रह गए।',
    warn: 'पन्ने तेज़ बदलते हैं। मिर्गी हो या तेज़ चमक से परेशानी होती हो, तो इसे न चलाएँ।',
    open: 'किताब खोलिए',
    points: ['ऊपर, बाईं ओर', 'बीच में', 'नीचे, दाईं ओर'],
    gaze: 'नज़र हल्की रोशनी पर रखिए',
    dontRead: 'पढ़ने की कोशिश मत कीजिए, बस देखते रहिए।',
    hold: 'दबाकर रखिए, पन्ने पलटेंगे',
    holding: 'बढ़िया, दबाए रखिए…',
    tapHint: 'या एक बार tap कीजिए, अपने आप पलटेंगे',
    pause: 'रोकने के लिए tap कीजिए',
    wordsTitle: 'किताब बंद। कौन से 4 शब्द बार-बार दिखे?',
    wordsButton: 'देखिए, कितने पकड़े',
    wordsDone: ['कोई बात नहीं, यही तो अभ्यास है।', 'कोई बात नहीं, यही तो अभ्यास है।', 'शुरुआत हो गई!', 'बहुत बढ़िया!', 'वाह, चारों पकड़ लिए!'],
    next: 'आगे',
    findTitle: 'अब एक सवाल। जवाब इसी किताब में है:',
    findStart: 'Flip करके ढूँढिए',
    findHint: 'सवाल मन में रखिए। जवाब दिखे, तो पन्ने पर tap कीजिए।',
    findStopped: 'पन्ना पढ़िए। जवाब मिला?',
    prev: 'पिछला पन्ना',
    fwd: 'अगला पन्ना',
    again: 'फिर पलटिए',
    show: 'पन्ना दिखाइए',
    got: 'जवाब मिल गया',
    wrong: 'यह नहीं। एक बार फिर किताब में देखिए।',
    right: 'सही जवाब!',
    rightOwn: 'सही! और यह जवाब आपने ख़ुद ढूँढा।',
    doneTitle: 'आपने अभी यह किया',
    doneFlips: 'बार पूरी किताब पलटी',
    doneWords: 'शब्द पकड़े',
    doneAnswer: 'जवाब किताब में मिला',
    bridge: 'यह सिर्फ़ 3 बिंदु और एक छोटी किताब थी। 30 दिन में आप पन्ने के पूरे 9 बिंदुओं पर अभ्यास करते हैं, अपनी किताब से, Dr. Kapil की 7 Live classes के साथ।',
    refund: 'पहली 2 Live classes देखिए। ठीक न लगे, तो पूरे पैसे वापस।',
    replay: 'फिर से खेलिए',
    soundOn: 'आवाज़ चालू करें',
    soundOff: 'आवाज़ बंद करें',
    bookLabel: 'छोटी किताब का demo',
  },
  flip: {
    title: 'Flip Reading',
    lead: 'पन्ने पलटते जाइए। हर पन्ने को देखिए, मन में उसका चित्र बनाइए, और किताब बंद करके अपने शब्दों में सुनाइए।',
    steps: [
      { n: '1', icon: 'eye', title: 'देखो', text: 'पन्ना पलटते हुए ध्यान से देखिए।' },
      { n: '2', icon: 'image', title: 'मन में चित्र बनाओ', text: 'जो देखा, उसका चित्र मन में बनाइए।' },
      { n: '3', icon: 'mic', title: 'सुनाओ', text: 'किताब बंद कीजिए और अपने शब्दों में सुनाइए।' },
    ],
    note: 'यह एक अभ्यास है, जो Live classes में सिखाया और कराया जाता है।',
  },
  practice: {
    title: '30 दिन में हम किस पर काम करेंगे',
    lead: 'चमत्कार जैसा अनुभव, पीछे रोज़ का अभ्यास।',
    items: [
      { icon: 'sparkles', title: 'Visualisation', text: 'पढ़ी बात का चित्र मन में बनाना।' },
      { icon: 'layers', title: 'शब्दों के समूह पढ़ना', text: 'एक-एक शब्द नहीं, शब्दों के समूह एक साथ पढ़ना।' },
      { icon: 'mic', title: 'याद करके सुनाना', text: 'किताब बंद करके याद से बोलना (active recall)।' },
      { icon: 'repeat', title: 'दोहराव', text: 'रोज़ थोड़ा-थोड़ा अभ्यास, ताकि आदत बन जाए।' },
    ],
  },
  journey: {
    title: 'आज की मुश्किल, 30 दिन का लक्ष्य',
    from: 'आज',
    to: '30 दिन बाद का लक्ष्य',
    rows: [
      { pain: 'जो पढ़ते हैं, वह थोड़ी देर में भूल जाते हैं।', goal: 'पढ़ी हुई बात अपने शब्दों में सुना पाना।' },
      { pain: 'पढ़ते समय ध्यान इधर-उधर भटकता है।', goal: 'पढ़ते समय ध्यान टिकाना।' },
      { pain: 'किताबें ज़्यादा हैं, समय कम है।', goal: 'कम समय में पूरी किताब से गुज़रना।' },
    ],
    note: 'लक्ष्य एक दिशा है, गारंटी नहीं। नतीजा हर व्यक्ति का अलग होता है।',
  },
  app: {
    title: 'App में आपका Day 1 से Day 30 तक का सफ़र',
    steps: [
      { n: 'Day 1', title: 'पहला टेस्ट' },
      { n: 'हर दिन', title: '10–15 मिनट' },
      { n: 'Day 30', title: 'दूसरा टेस्ट' },
      { n: 'अंत में', title: 'Certificate' },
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
  trainer: {
    title: 'आपके Trainer',
    photoAlt: 'Dr. Kapil Dev Sharma',
    name: 'Dr. Kapil Dev Sharma',
    points: ['PhD', '15 साल प्रोफ़ेसर', '500+ workshops'],
  },
  eeg: {
    title: 'दिमाग़ का ध्यान, EEG पर Live',
    id: 'noVPcufo8q0',
    short: true,
    videoTitle: 'EEG पर Live Brain Focus',
    note: 'यह demo है, medical test नहीं।',
  },
  podcast: {
    title: 'Podcast',
    id: 'tOh0g5B0zqc',
    short: false,
    videoTitle: 'Podcast: Dr. Kapil Dev Sharma की बातचीत',
  },
  classes: {
    title: '7 Live classes',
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
      { q: 'Flip Reading क्या है?', a: 'पन्ने पलटते हुए देखना, मन में चित्र बनाना, और फिर अपने शब्दों में सुनाना। यह एक अभ्यास है, जो Live classes में सिखाया और कराया जाता है।' },
      { q: '"2 घंटे में एक किताब" क्या वादा है?', a: 'यह हमारा लक्ष्य है, गारंटी नहीं। हर व्यक्ति का नतीजा उम्र, किताब और अभ्यास पर निर्भर है।' },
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
  final: { title: 'पन्ने पलटिए। पढ़िए। सुनाइए। 9 जनवरी से शुरू कीजिए।' },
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

/** The shape of the wording, for the other language: same keys, any text. */
export type Widen<T> = T extends string ? string : T extends 1 | 2 | 3 ? 1 | 2 | 3 : T extends boolean ? boolean : T extends readonly (infer U)[] ? readonly Widen<U>[] : { readonly [K in keyof T]: Widen<T[K]> }
export type QsrContent = Widen<typeof qsr>
