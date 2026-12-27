// /4-day-class: every word on the page, Hindi only. Owner copy (Dec 2026).
// Rules the page keeps (guarded by fourDayClass.test.ts): no "free" / "मुफ़्त" /
// "निःशुल्क" / "demo class", no other program's name, price or link, no
// invented numbers.

export const FOUR_DAY_PATH = '/4-day-class'
/** WhatsApp text every button opens with. */
export const FOUR_DAY_WA_MESSAGE = '4 रातें'

export const fourDayMeta = {
  title: '4 रातें: Overthinking से शांति तक | Dr. Kapil',
  description: 'Dr. Kapil Dev Sharma के साथ 4 रातों की Live Zoom workshop, रात 8–10। Overthinking से शांति, रिश्तों में जुड़ाव, Telepathy का अनुभव। Pay As You Wish.',
}

export type ClassVideo = { id: string; short: boolean; title: string }

export const fourDay = {
  ui: {
    skip: 'सीधे पेज पर जाइए',
    whatsappLabel: 'WhatsApp पर बात कीजिए',
    play: 'वीडियो चलाइए',
    stickyLabel: '4 रातें',
    stickyButton: 'मेरी जगह रखें',
    waNote: 'WhatsApp खुलेगा, बस message भेज दीजिए',
  },
  hero: {
    time: 'रात 8–10',
    zoom: 'Zoom Live',
    photoAlt: 'Dr. Kapil Dev Sharma अपनी workshop में, ध्यान करते प्रतिभागियों के साथ',
    h1: 'जिस शांति को आप बाहर ढूँढ रहे हैं, वह 4 रातों में भीतर मिल सकती है।',
    workshop: 'पूरी 4 रातों की Live workshop',
    sub: 'Overthinking को शांत कीजिए। रिश्तों में फिर से जुड़िए। Telepathy और Cosmic Fusion को ख़ुद अनुभव कीजिए।',
    trust: '2014 से 10,000+ लोग · 300+ video reviews',
    cta: 'मेरी जगह रखें',
    small: 'Pay As You Wish: क्लास के बाद, जितना मन कहे।',
  },
  whole: {
    title: 'यह demo या preview class नहीं, पूरी workshop है',
    items: [
      '4 रातें × 2 घंटे = 8 घंटे, Live',
      'पूरा अभ्यास: ध्यान, Heart-Brain Coherence, Telepathy, Cosmic Fusion',
      'कुछ भी "अगली paid class" के लिए रोका नहीं जाएगा',
      'आख़िरी रात तक आपके पास अपनी रोज़ की साधना होगी',
    ],
    doing: 'आप सिर्फ़ सुनेंगे नहीं, आँखें बंद करके ख़ुद करेंगे।',
  },
  pain: {
    title: 'रात के 2 बजे हैं। घर सो रहा है, आपका मन नहीं।',
    lead: 'वही बात, सौवीं बार। "मैंने ऐसा क्यों कहा?" "कल क्या होगा?" "वह बदल क्यों गया?"',
    items: [
      'सब कुछ है, फिर भी भीतर कुछ ख़ाली है',
      'जिससे सबसे ज़्यादा प्यार है, उसी से बात नहीं हो पाती',
      'छोटा-सा फ़ैसला भी दिनों तक अटका रहता है',
      'ध्यान में बैठते हैं, तो विचार और तेज़ हो जाते हैं',
    ],
    note: 'आप कमज़ोर नहीं हैं। आपका मन बस बहुत दिनों से थका हुआ है।',
  },
  graph: {
    title: 'आपका दिमाग़ overthink क्यों करता है?',
    lead: 'क्योंकि वह आपको बचाना चाहता है।',
    toggleLabel: 'दिमाग़ और दिल की स्थिति चुनिए',
    running: 'जब मन दौड़ता है',
    calm: 'जब मन शांत है',
    captionRunning: 'मन दौड़ रहा है: Amygdala लाल और धड़कती हुई, Prefrontal cortex धूसर, Vagus nerve धीमी, SNS हावी, दिल तेज़।',
    captionCalm: 'मन शांत है: Amygdala शांत, Prefrontal cortex और Vagus nerve हरे, PNS हावी, दिल धीमा।',
    stepsRunning: [
      { n: '1', text: 'Amygdala अलार्म बजाती है: "कुछ ग़लत होने वाला है।"' },
      { n: '2', text: 'SNS शरीर को दौड़ा देता है: तेज़ धड़कन, उड़ी हुई नींद।' },
      { n: '3', text: 'Prefrontal cortex, यानी आपकी समझ, पीछे छूट जाती है।' },
    ],
    stepsCalm: [
      { n: '1', text: 'Vagus nerve शांति का संकेत देती है' },
      { n: '2', text: 'PNS शरीर को ठहराता है: धीमी धड़कन, गहरी साँस' },
      { n: '3', text: 'Prefrontal cortex लौटती है: साफ़ फ़ैसला' },
    ],
    way: 'लौटने का रास्ता: गहरी साँस और ध्यान से Vagus nerve शांति का संकेत देती है, PNS शरीर को ठहराता है, और समझ फिर आपके हाथ में आती है।',
    labels: { amygdala: 'Amygdala', pfc: 'Prefrontal cortex', vagus: 'Vagus nerve', heart: 'दिल', sns: 'SNS', pns: 'PNS' },
  },
  nights: {
    title: '4 रातें, 4 दरवाज़े',
    carry: 'साथ ले जाएँगे:',
    items: [
      { icon: '🌙', title: 'मन का शोर थमता है', text: 'साँस और गहरे ध्यान से overthinking, stress, बेचैनी को छोड़ना।', carry: 'रात को मन शांत करने का अभ्यास।' },
      { icon: '❤️', title: 'रिश्तों की गाँठ खुलती है', text: 'Heart-Brain Coherence। जो कह नहीं पाए, जो भूल नहीं पाए, उसे हल्का करना।', carry: 'ग़ुस्से और दूरी के बीच ठहरने की कला।' },
      { icon: '🔮', title: 'Telepathy, बिना शब्दों का संवाद', text: 'अपनों तक मन से भाव पहुँचाना और भीतर की आवाज़ सुनकर फ़ैसला लेना।', carry: 'मन से मन जुड़ने का अनुभव।' },
      { icon: '✨', title: 'Cosmic Fusion', text: 'अपने प्राण को ब्रह्मांड की ऊर्जा से जोड़ने की साधना।', carry: 'रोज़ की 15 मिनट की साधना।' },
    ],
  },
  about: {
    title: 'मेरे बारे में',
    photoAlt: 'Dr. Kapil Dev Sharma',
    text: '2016 में मैं पूरे एक साल हिमालय में रहा। 2017 से Telepathy सिखा रहा हूँ। 15 साल प्रोफ़ेसर, PhD, 500+ workshops। पर मेरी असली पहचान वे लोग हैं, जो भारी मन लेकर आए और हल्के होकर लौटे।',
  },
  reviews: {
    title: 'उन्हीं से सुनिए, जिन्होंने अनुभव किया',
    titleMore: 'और लोगों के अनुभव',
    // Real videos already on this site (src/config/retreat21.ts); titles are plain descriptions of what each one is.
    first: [
      { id: 'FqZEOE00sJU', short: true, title: 'Overthinking और stress से शांति' },
      { id: 'lqepnUkMQSk', short: false, title: '"मैं फिर से ख़ुद को मिल गया"' },
      { id: 'Mc795RsxQVU', short: false, title: 'Telepathy का अनुभव' },
    ],
    second: [
      { id: 'aaXbVSt_xsg', short: true, title: 'आध्यात्मिक अनुभव और शांति' },
      { id: 'pRG3sdsXiHM', short: false, title: 'एक ईसाई पादरी का अनुभव' },
      { id: 's87Pxs0EP58', short: true, title: 'Cosmic Fusion का अनुभव' },
    ],
  },
  fee: {
    title: 'Pay As You Wish',
    text: 'चारों रातें पूरी कीजिए। फिर जितना मन कहे, उतना दीजिए।',
    note: 'कोई तय रकम नहीं, कोई दबाव नहीं।',
  },
  faq: {
    title: 'अक्सर पूछे जाने वाले सवाल',
    items: [
      { q: 'पहले कभी ध्यान नहीं किया?', a: 'हर अभ्यास पहले क़दम से शुरू होगा।' },
      { q: 'Telepathy कोई भी सीख सकता है?', a: 'खुला मन और अभ्यास चाहिए।' },
      { q: 'Zoom link कब मिलेगा?', a: 'जगह रखते ही WhatsApp पर।' },
      { q: 'चारों रातें ज़रूरी हैं?', a: 'हाँ, हर रात अगली की तैयारी है।' },
      { q: 'इलाज या दवा चल रही है?', a: 'उसे जारी रखें। यह इलाज की जगह नहीं है।' },
    ],
  },
  final: {
    title: 'एक साल बाद भी मन यहीं हो सकता है। या 4 रातों में नई शुरुआत।',
    cta: 'WhatsApp पर मेरी जगह रखें',
  },
  legal: { privacy: 'Privacy', refund: 'Refund policy', terms: 'Terms', copyright: '© Mind Ur Mind · Dr. Kapil Dev Sharma' },
} as const

/** What the shared page sections (hero, pain, 4 nights, reviews, about, FAQ) read: Hindi on /4-day-class and /hi, English on /. */
export type ClassCopy = {
  hero: { time: string; zoom: string; photoAlt: string; h1: string; workshop: string; sub: string; trust: string; cta: string; small: string }
  pain: { title: string; lead: string; items: readonly string[]; note: string }
  nights: { title: string; carry: string; items: ReadonlyArray<{ icon: string; title: string; text: string; carry: string }> }
  reviews: { title: string; titleMore: string; first: ReadonlyArray<ClassVideo>; second: ReadonlyArray<ClassVideo> }
  ui: { play: string; waNote: string }
  about: { title: string; photoAlt: string; text: string }
  faq: { title: string; items: ReadonlyArray<{ q: string; a: string }> }
}

/** The workshop photo in the hero (a real photo from the site's own gallery). */
export const CLASS_HERO_PHOTO = '/gallery/workshop-2026-ws18.jpg'
