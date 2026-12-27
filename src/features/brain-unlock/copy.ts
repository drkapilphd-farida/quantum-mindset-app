import type { BuRole } from "./passages";
import type { ClassBand } from "./types";

// Brain Unlock — every on-screen line, English and Hindi (founder spec,
// 13 Nov 2026). Honest wording: "you saw it yourself", never "guaranteed";
// real numbers only; no fake timers, seats or percentiles.

export type BuCopy = {
  pageName: string;
  langLabel: string;
  sound: { on: string; off: string };
  hook: {
    title: string;
    sub: string;
    roles: Record<BuRole, string>;
    classQ: string;
    classes: Record<ClassBand, string>;
    optional: string;
    next: string;
  };
  pain: Record<BuRole, string>;
  yes: string;
  promise: {
    title: string;
    trust: string[];
    duoQ: string;
    duo: string;
    solo: string;
    duoSub: string;
    start: string;
    noSignup: string;
  };
  progress: {
    check: string;
    superpower: (n: number) => string;
    labels: [string, string, string, string];
    /** The time-left line over the bar (seconds left, an estimate). */
    timeLeft: (seconds: number) => string;
    /** Between unlocks: "2 of 3 done! 🔥". */
    cheer: (done: number) => string;
  };
  handoff: {
    toChild: string;
    toParent: string;
    ready: string;
    childName: string;
    parentName: string;
  };
  check: {
    intro: string;
    speedTitle: string;
    speedHint: string;
    startReading: string;
    readTitle: string;
    readHint: string;
    done: string;
    oneQuestion: string;
    memoryTitle: string;
    memoryHint: string;
    show: string;
    pickTitle: string;
    picked: (n: number) => string;
    focusTitle: string;
    focusHint: string;
    go: string;
    next: (n: number) => string;
    complete: string;
    completeSub: string;
    unlockNow: string;
  };
  speed: {
    title: string;
    teach: string;
    modeTitle: string;
    modeHint: (before: number, now: number) => string;
    start: string;
    slower: string;
    faster: string;
    tapHint: string;
    paused: string;
    questions: string;
    q: (i: number, n: number) => string;
    next: string;
    reveal: string;
    improved: (b: number, a: number) => string;
    flat: (b: number, a: number) => string;
    notCounted: (a: number, b: number) => string;
  };
  memory: {
    title: string;
    recap: (n: number) => string;
    teach: string;
    play: string;
    replay: string;
    again: string;
    recallTitle: string;
    recallHint: string;
    backTitle: string;
    backHint: string;
    undo: string;
    check: string;
    improved: (b: number, a: number, backwards: boolean) => string;
    flat: (b: number, a: number) => string;
  };
  focus: {
    title: string;
    teach: string;
    breatheIn: string;
    breatheOut: string;
    gridTitle: string;
    improved: (b: number, a: number) => string;
    flat: (b: number, a: number) => string;
  };
  kind: string;
  sawIt: string;
  unlocked: string;
  nextSuperpower: string;
  seeReport: string;
  report: {
    title: string;
    speed: string;
    memory: string;
    focus: string;
    wpm: string;
    score: string;
    yourType: string;
    disclaimer: string;
    main: string;
    roleLine: Record<BuRole, string>;
    team: string;
    duoLine: (b: number, a: number) => string;
    you: string;
    child: string;
    notCounted: string;
  };
  lead: {
    title: string;
    retest: string;
    /** Under the main button: what happens on tap. */
    chatHint: string;
    orNumber: string;
    sendToNumber: string;
    savingNumber: string;
    numberSaved: string;
    name: string;
    phone: string;
    email: string;
    submit: string;
    saving: string;
    privacy: string;
    sent: string;
    sentSub: string;
    again: string;
    errors: {
      phoneMissing: string;
      phoneInvalid: string;
      email: string;
      tooMany: string;
    };
  };
  share: { title: string; image: string; download: string; whatsapp: string };
  offer: {
    reviewsTitle: string;
    stripTitle: string;
    plansTitle: string;
    recommended: string;
    selfName: string;
    selfSub: string;
    liveName: string;
    liveSub: string;
    oneTime: string;
    selfCta: string;
    liveCta: string;
    whatsapp: string;
    batch: (date: string, seats: number | null) => string;
    guaranteeLink: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
    retake: string;
  };
  /** Brain Test v2 (founder, 25 Nov 2026): one welcome screen, each superpower before → teach → after, a plain result. */
  v2: {
    welcomeTitle: string;
    welcomeSub: string;
    trust: string;
    soundTip: string;
    start: string;
    steps: [string, string, string];
    speedIntro: { title: string; hint: string; go: string };
    memoryIntro: { title: string; hint: string; go: string };
    focusIntro: { title: string; hint: string; go: string };
    memoryRecap: (n: number) => string;
    skipBack: string;
    resultTitle: string;
    resultLine: string;
    fair: string;
    qrHint: string;
    /** Welcome line when the bot link knows the name; {name} is replaced. */
    hello: string;
    /** Result page when the bot sends the card by itself ({name} replaced, may be empty). */
    autoSending: string;
    autoSent: string;
    autoSentSub: string;
    openWhatsApp: string;
  };
  error: string;
};

const en: BuCopy = {
  pageName: "Brain Unlock",
  langLabel: "Language",
  sound: { on: "Sound on", off: "Sound off" },
  hook: {
    title: "Who is this for?",
    sub: "One tap — then 5 minutes of brain play.",
    roles: {
      parent: "👩‍👧 Parent (for my child)",
      student: "👨‍🎓 Student",
      professional: "💼 Professional",
    },
    classQ: "Which class?",
    classes: {
      "5-8": "Class 5–8",
      "9-10": "Class 9–10",
      "11-12": "Class 11–12",
      college: "College",
    },
    optional: "Optional",
    next: "Next →",
  },
  pain: {
    parent: "Does your child study for hours, but still forget in the exam?",
    student: "Does your mind drift away while you study?",
    professional: "You read a lot every day, but remember little?",
  },
  yes: "Yes, that’s me",
  promise: {
    title: "In 5 minutes, let’s unlock 3 hidden superpowers of your brain.",
    trust: [
      "10,000+ learners",
      "500+ workshops",
      "Dr. Kapil Dev Sharma, Brain, Mind & Meditation Coach",
    ],
    duoQ: "How do you want to play?",
    duo: "👩‍👧 Play together with your child",
    solo: "🙋 Just me",
    duoSub: "Take turns on one phone. See both results side by side.",
    start: "Start Brain Unlock →",
    noSignup: "No sign-up. Free.",
  },
  progress: {
    check: "Brain Check",
    superpower: (n) => `Superpower ${n} of 3`,
    labels: ["Check", "⚡ Speed", "🧠 Memory", "🎯 Focus"],
    timeLeft: (sec) =>
      sec < 45
        ? "Almost done!"
        : sec < 90
          ? "About 1 minute left"
          : `About ${Math.round(sec / 60)} minutes left`,
    cheer: (done) => (done >= 2 ? `${done} of 3 done! 🔥` : `${done} of 3 done! 💪`),
  },
  handoff: {
    toChild: "Now hand the phone to your child 👉",
    toParent: "Now hand the phone back to the parent 👈",
    ready: "Ready — let’s go!",
    childName: "Child’s turn",
    parentName: "Parent’s turn",
  },
  check: {
    intro: "First, a quick Brain Check (about 1 minute). No scores yet!",
    speedTitle: "Read this at your normal speed",
    speedHint: "Read it once, like you usually do. Then tap Done.",
    startReading: "Start reading",
    readTitle: "Last one: read a short text",
    readHint: "Read it once at your normal speed, then tap Done. One quick question after.",
    done: "Done ✓",
    oneQuestion: "One quick question",
    memoryTitle: "Remember 5 words",
    memoryHint: "Each word shows for 2 seconds.",
    show: "Show the words",
    pickTitle: "Tap the 5 words you saw",
    picked: (n) => `${n} of 5 picked`,
    focusTitle: "Tap 1 to 16 in order",
    focusHint: "As fast as you can. Start with 1.",
    go: "Go!",
    next: (n) => `Next: ${n}`,
    complete: "Brain Check complete ✅",
    completeSub: "Now let’s unlock!",
    unlockNow: "Unlock my superpowers →",
  },
  speed: {
    title: "⚡ Speed Superpower",
    teach:
      "Your eyes usually jump back and forth while reading. Now the words will come to your eyes, one at a time. Just keep looking at the red letter in the middle.",
    modeTitle: "Word Flash: a NEW passage, one word at a time",
    modeHint: (before, now) =>
      `Your normal speed: ${before} WPM → Now: ${now} WPM ⚡`,
    start: "Start ▶",
    slower: "Slower",
    faster: "Faster",
    tapHint: "Tap the box to pause. Use − / + to change the speed.",
    paused: "Paused. Tap to continue",
    questions: "Two quick questions about what you just read",
    q: (i, n) => `Question ${i} of ${n}`,
    next: "Next",
    reveal: "See my result",
    improved: (b, a) => `⚡ ${b} → ${a} WPM, and you understood it!`,
    flat: (b, a) => `⚡ ${b} → ${a} WPM, with understanding`,
    notCounted: (a, b) =>
      `You read at ${a} WPM, but the questions were tricky this time. Your speed today: ${b} WPM.`,
  },
  memory: {
    title: "🧠 Memory Superpower",
    recap: (n) => `Earlier you remembered ${n} of 5.`,
    teach:
      "Here is the secret: your brain loves pictures and stories. Now we’ll link 5 new words into one funny story. See each picture clearly in your mind.",
    play: "Play the story ▶",
    replay: "I’ve got it → Recall",
    again: "Hear it again",
    recallTitle: "Tap the words in story order",
    recallHint: "First word first.",
    backTitle: "Bonus: now say them backwards! 🔄",
    backHint: "Last word first.",
    undo: "Undo",
    check: "Check",
    improved: (b, a, back) =>
      back
        ? `🧠 ${b}/5 → ${a}/5, and backwards too! 🎉`
        : `🧠 ${b}/5 → ${a}/5, in order! 🎉`,
    flat: (b, a) => `🧠 ${b}/5 → ${a}/5`,
  },
  focus: {
    title: "🎯 Focus Superpower",
    teach:
      "Look softly at the glowing dot. Breathe in for 4… and out for 6. Let your mind settle.",
    breatheIn: "Breathe in…",
    breatheOut: "Breathe out…",
    gridTitle: "A NEW grid. Tap 1 to 16 in order",
    improved: (b, a) => `🎯 Focus time ${b}s → ${a}s`,
    flat: (b, a) => `🎯 Focus time ${b}s → ${a}s`,
  },
  kind: "Great effort! In 30 days of practice this grows step by step.",
  sawIt: "You just saw it yourself.",
  unlocked: "Superpower unlocked!",
  nextSuperpower: "Next superpower →",
  seeReport: "See my Brain Unlock Report →",
  report: {
    title: "Your Brain Unlock Report",
    speed: "Reading speed",
    memory: "Memory",
    focus: "Focus",
    wpm: "WPM",
    score: "Brain Unlock Score",
    yourType: "Your Brain Type",
    disclaimer:
      "Brain Types are a fun way to show your result, not a medical or psychological test.",
    main: "This was just 5 minutes. In Quantum Speed Reading, this happens every day for 30 days, with Dr. Kapil.",
    roleLine: {
      parent:
        "Your child doesn’t need more hours. They need the right method. You just saw it work.",
      student: "Imagine your exam prep with this speed and memory.",
      professional:
        "Get back hours every week with faster reading and stronger recall.",
    },
    team: "Team Score",
    duoLine: (b, a) =>
      `You just watched your child go from ${b}/5 to ${a}/5 in one minute.`,
    you: "You",
    child: "Child",
    notCounted: "today",
  },
  lead: {
    title:
      "Get your personal 30-day plan from Dr. Kapil + your biggest gap and how to fix it, on WhatsApp",
    retest: "🔁 Plus a free Day-30 re-test link, to see how far you’ve come",
    chatHint: "Opens WhatsApp with your results typed in. Just tap Send, no form to fill.",
    orNumber: "Or get it on your number",
    sendToNumber: "Send it to my number",
    savingNumber: "Saving…",
    numberSaved: "Saved ✅ Dr. Kapil will send your plan to your WhatsApp number.",
    name: "Your name (optional)",
    phone: "WhatsApp number",
    email: "Email (optional)",
    submit: "Get my plan on WhatsApp",
    saving: "Opening WhatsApp…",
    privacy:
      "We use your number only to send your report and Quantum Speed Reading updates. Reply STOP any time.",
    sent: "Your report is saved ✅",
    sentSub:
      "WhatsApp opened with your report typed in. Just tap Send and Dr. Kapil will send your 30-day plan. Your plans are just below.",
    again: "Open WhatsApp again",
    errors: {
      phoneMissing: "Please enter your WhatsApp number, so Dr. Kapil can send your plan.",
      phoneInvalid: "That number doesn’t look right. Please check the 10 digits.",
      email: "That email doesn’t look right. Fix it or leave it empty.",
      tooMany: "Too many tries. Please wait a minute and try again.",
    },
  },
  share: {
    title: "Share your Brain Type",
    image: "Share my result card",
    download: "Download report image",
    whatsapp: "Share on WhatsApp",
  },
  offer: {
    reviewsTitle: "Real learners, real change",
    stripTitle: "Real students’ reading speed, before → after:",
    plansTitle: "Choose your Quantum Speed Reading plan",
    recommended: "Recommended",
    selfName: "Self-paced",
    selfSub: "All 7 classes recorded · 30 days of app practice",
    liveName: "Live batch",
    liveSub: "7 live classes with Dr. Kapil · 30 days of app practice",
    oneTime: "one-time",
    selfCta: "Start Self-paced ₹2,999",
    liveCta: "Join the Live Batch",
    whatsapp: "Talk on WhatsApp",
    batch: (date, seats) =>
      seats === null
        ? `Next live batch: ${date}`
        : `Next live batch: ${date} · ${seats} seats left`,
    guaranteeLink: "See full terms",
    faqTitle: "Questions",
    faq: [
      {
        q: "How many minutes a day?",
        a: "10–15 minutes of app practice a day, plus the 7 classes (live or recorded).",
      },
      {
        q: "What age is it for?",
        a: "Students from Class 5, college students, exam aspirants and working professionals.",
      },
      {
        q: "Online or offline?",
        a: "Online: classes on Zoom (or recorded) and practice in the app on any phone.",
      },
      {
        q: "What is the Results Guarantee?",
        a: "A full refund if you complete all 30 days and all 7 classes, take both reading tests, and on Day 30 neither your effective reading speed nor your retention has improved.",
      },
      {
        q: "What happens after payment?",
        a: "The app unlocks at once for the email you pay with, and our team sends you a WhatsApp welcome with the next steps.",
      },
    ],
    retake: "Take Brain Unlock",
  },
  v2: {
    welcomeTitle: "Unlock 3 superpowers of your brain in 5 minutes",
    welcomeSub: "Speed · Memory · Focus. See your own before → after.",
    trust: "Dr. Kapil Dev Sharma · 15 years a professor · 12+ years a mind coach",
    soundTip: "🎧 Keep your sound on",
    start: "Start",
    steps: ["⚡ Speed", "🧠 Memory", "🎯 Focus"],
    speedIntro: {
      title: "Read this at your normal speed",
      hint: "Read it once, like you usually do. Then tap Done. One easy question after.",
      go: "Start reading",
    },
    memoryIntro: {
      title: "Remember 5 words",
      hint: "Each word shows for 2 seconds. Remember as many as you can.",
      go: "Show the words",
    },
    focusIntro: {
      title: "Tap 1 to 16 in order",
      hint: "As fast as you can. The clock starts after 3-2-1.",
      go: "Go!",
    },
    memoryRecap: (n) => `You remembered ${n} of 5. Now the secret.`,
    skipBack: "Skip the bonus",
    resultTitle: "Your Brain Test result",
    resultLine:
      "This was just 5 minutes. Get your personal 30-day plan from Dr. Kapil on WhatsApp.",
    fair: "Each “after” used new words and a new passage, so the change comes from the technique.",
    qrHint: "On a computer? Scan this with your phone to open WhatsApp.",
    hello: "Namaste {name} 🙏",
    autoSending: "Sending your report to WhatsApp…",
    autoSent: "✅ {name}, your report card is on its way to your WhatsApp",
    autoSentSub: "Open WhatsApp — Dr. Kapil's next step for you is waiting there.",
    openWhatsApp: "Open WhatsApp",
  },
  error: "Something went wrong. Please try again.",
};

const hi: BuCopy = {
  pageName: "Brain Unlock",
  langLabel: "भाषा",
  sound: { on: "आवाज़ चालू", off: "आवाज़ बंद" },
  hook: {
    title: "यह किसके लिए है?",
    sub: "एक tap — फिर 5 मिनट का brain play.",
    roles: {
      parent: "👩‍👧 Parent (अपने बच्चे के लिए)",
      student: "👨‍🎓 Student",
      professional: "💼 Professional",
    },
    classQ: "कौन-सी class?",
    classes: {
      "5-8": "Class 5–8",
      "9-10": "Class 9–10",
      "11-12": "Class 11–12",
      college: "College",
    },
    optional: "ज़रूरी नहीं",
    next: "आगे →",
  },
  pain: {
    parent: "क्या आपका बच्चा घंटों पढ़ता है, फिर भी exam में भूल जाता है?",
    student: "पढ़ते-पढ़ते दिमाग़ कहीं और चला जाता है?",
    professional: "रोज़ बहुत पढ़ते हैं, लेकिन याद कम रहता है?",
  },
  yes: "हाँ, बिल्कुल",
  promise: {
    title: "5 मिनट में आपके दिमाग़ की 3 छुपी शक्तियाँ unlock करते हैं।",
    trust: [
      "10,000+ learners",
      "500+ workshops",
      "Dr. Kapil Dev Sharma, Brain, Mind & Meditation Coach",
    ],
    duoQ: "कैसे खेलना चाहेंगे?",
    duo: "👩‍👧 बच्चे के साथ मिलकर",
    solo: "🙋 सिर्फ़ मैं",
    duoSub: "एक ही फ़ोन पर बारी-बारी से। दोनों के नतीजे साथ-साथ।",
    start: "Brain Unlock शुरू करें →",
    noSignup: "कोई sign-up नहीं। मुफ़्त।",
  },
  progress: {
    check: "Brain Check",
    superpower: (n) => `Superpower ${n} / 3`,
    labels: ["Check", "⚡ Speed", "🧠 Memory", "🎯 Focus"],
    timeLeft: (sec) =>
      sec < 45
        ? "बस हो गया!"
        : sec < 90
          ? "लगभग 1 मिनट बाकी"
          : `लगभग ${Math.round(sec / 60)} मिनट बाकी`,
    cheer: (done) => (done >= 2 ? `3 में से ${done} पूरे! 🔥` : `3 में से ${done} पूरा! 💪`),
  },
  handoff: {
    toChild: "अब फ़ोन अपने बच्चे को दीजिए 👉",
    toParent: "अब फ़ोन वापस parent को दीजिए 👈",
    ready: "तैयार — चलिए!",
    childName: "बच्चे की बारी",
    parentName: "Parent की बारी",
  },
  check: {
    intro: "पहले एक छोटा-सा Brain Check (लगभग 1 मिनट)। अभी कोई score नहीं!",
    speedTitle: "इसे अपनी normal speed से पढ़िए",
    speedHint: "जैसे आप हमेशा पढ़ते हैं, एक बार पढ़िए। फिर Done दबाइए।",
    startReading: "पढ़ना शुरू करें",
    readTitle: "आख़िरी: एक छोटा text पढ़िए",
    readHint: "अपनी normal speed से एक बार पढ़िए, फिर Done दबाइए। उसके बाद एक छोटा सवाल।",
    done: "Done ✓",
    oneQuestion: "एक छोटा-सा सवाल",
    memoryTitle: "5 शब्द याद रखिए",
    memoryHint: "हर शब्द 2 सेकंड दिखेगा।",
    show: "शब्द दिखाइए",
    pickTitle: "जो 5 शब्द देखे, उन पर tap कीजिए",
    picked: (n) => `5 में से ${n} चुने`,
    focusTitle: "1 से 16 तक क्रम से tap कीजिए",
    focusHint: "जितनी जल्दी हो सके। 1 से शुरू कीजिए।",
    go: "शुरू!",
    next: (n) => `अगला: ${n}`,
    complete: "Brain Check पूरा ✅",
    completeSub: "अब unlock करते हैं!",
    unlockNow: "मेरी superpowers unlock करें →",
  },
  speed: {
    title: "⚡ Speed Superpower",
    teach:
      "पढ़ते समय आपकी आँखें आगे-पीछे भटकती रहती हैं। अब शब्द ख़ुद आपकी आँखों तक आएँगे, एक-एक करके। बस बीच के लाल अक्षर पर नज़र टिकाए रखिए।",
    modeTitle: "Word Flash: एक नया passage, एक बार में एक शब्द",
    modeHint: (before, now) =>
      `आपकी सामान्य speed: ${before} WPM → अब: ${now} WPM ⚡`,
    start: "शुरू ▶",
    slower: "धीमा",
    faster: "तेज़",
    tapHint: "रुकने के लिए बॉक्स पर टैप करें। speed बदलने के लिए − / + दबाइए।",
    paused: "रुका है, जारी रखने के लिए टैप करें",
    questions: "अभी जो पढ़ा, उस पर दो छोटे सवाल",
    q: (i, n) => `सवाल ${i} / ${n}`,
    next: "आगे",
    reveal: "मेरा नतीजा देखें",
    improved: (b, a) => `⚡ ${b} → ${a} WPM, और आपने समझा भी!`,
    flat: (b, a) => `⚡ ${b} → ${a} WPM, समझ के साथ`,
    notCounted: (a, b) =>
      `आपने ${a} WPM पर पढ़ा, पर इस बार सवाल मुश्किल रहे। आज आपकी speed: ${b} WPM.`,
  },
  memory: {
    title: "🧠 Memory Superpower",
    recap: (n) => `पहले आपको 5 में से ${n} याद रहे।`,
    teach:
      "राज़ यह है: हमारे दिमाग़ को तस्वीरें और कहानियाँ बहुत पसंद हैं। अब हम 5 नए शब्दों को एक मज़ेदार कहानी में जोड़ेंगे। हर तस्वीर को मन में साफ़-साफ़ देखिए।",
    play: "कहानी चलाइए ▶",
    replay: "याद हो गया → Recall",
    again: "फिर से सुनिए",
    recallTitle: "कहानी के क्रम में शब्दों पर tap कीजिए",
    recallHint: "पहला शब्द सबसे पहले।",
    backTitle: "Bonus: अब उल्टे क्रम में! 🔄",
    backHint: "आख़िरी शब्द सबसे पहले।",
    undo: "Undo",
    check: "Check",
    improved: (b, a, back) =>
      back
        ? `🧠 ${b}/5 → ${a}/5, और उल्टा भी! 🎉`
        : `🧠 ${b}/5 → ${a}/5, क्रम से! 🎉`,
    flat: (b, a) => `🧠 ${b}/5 → ${a}/5`,
  },
  focus: {
    title: "🎯 Focus Superpower",
    teach:
      "चमकते हुए बिंदु को हल्के से देखिए। 4 तक साँस लीजिए… और 6 तक छोड़िए। मन को शांत होने दीजिए।",
    breatheIn: "साँस लीजिए…",
    breatheOut: "साँस छोड़िए…",
    gridTitle: "एक नया grid। 1 से 16 तक क्रम से tap कीजिए",
    improved: (b, a) => `🎯 Focus time ${b}s → ${a}s`,
    flat: (b, a) => `🎯 Focus time ${b}s → ${a}s`,
  },
  kind: "बहुत बढ़िया कोशिश! 30 दिन की practice में यह कदम-दर-कदम बढ़ता है।",
  sawIt: "आपने यह खुद देखा।",
  unlocked: "Superpower unlock हुई!",
  nextSuperpower: "अगली superpower →",
  seeReport: "मेरी Brain Unlock Report देखें →",
  report: {
    title: "आपकी Brain Unlock Report",
    speed: "Reading speed",
    memory: "Memory",
    focus: "Focus",
    wpm: "WPM",
    score: "Brain Unlock Score",
    yourType: "आपका Brain Type",
    disclaimer:
      "Brain Types नतीजा दिखाने का एक मज़ेदार तरीका हैं, कोई medical या psychological test नहीं।",
    main: "ये सिर्फ़ 5 मिनट थे। Quantum Speed Reading में यही 30 दिन रोज़ होता है, Dr. Kapil के साथ।",
    roleLine: {
      parent:
        "आपके बच्चे को ज़्यादा घंटों की नहीं, सही तरीके की ज़रूरत है। आपने उसे काम करते देखा।",
      student: "सोचिए, इस speed और memory के साथ आपकी exam की तैयारी कैसी होगी।",
      professional: "तेज़ पढ़ाई और पक्की याद से हर हफ़्ते घंटों का समय बचाइए।",
    },
    team: "Team Score",
    duoLine: (b, a) =>
      `आपने अभी अपने बच्चे को एक मिनट में ${b}/5 से ${a}/5 तक जाते देखा।`,
    you: "आप",
    child: "बच्चा",
    notCounted: "आज",
  },
  lead: {
    title:
      "Dr. Kapil से अपना personal 30-दिन का plan + आपकी सबसे बड़ी कमी और उसे ठीक करने का तरीका, WhatsApp पर पाइए",
    retest: "🔁 साथ में 30वें दिन का मुफ़्त re-test link, ताकि आप अपनी बढ़त देख सकें",
    chatHint: "WhatsApp आपके results लिखे हुए खुलेगा। बस Send दबाइए, कोई form नहीं भरना।",
    orNumber: "या अपने नंबर पर पाइए",
    sendToNumber: "मेरे नंबर पर भेजिए",
    savingNumber: "Save हो रहा है…",
    numberSaved: "Save हो गया ✅ Dr. Kapil आपका plan आपके WhatsApp नंबर पर भेजेंगे।",
    name: "आपका नाम (ज़रूरी नहीं)",
    phone: "WhatsApp नंबर",
    email: "Email (ज़रूरी नहीं)",
    submit: "मेरा plan WhatsApp पर पाइए",
    saving: "WhatsApp खोल रहे हैं…",
    privacy:
      "आपका नंबर सिर्फ़ report और Quantum Speed Reading updates भेजने के लिए। कभी भी STOP लिखकर बंद करें।",
    sent: "आपकी report save हो गई ✅",
    sentSub:
      "WhatsApp में आपकी report लिखी हुई खुल गई है। बस Send दबाइए, Dr. Kapil आपका 30-दिन का plan भेजेंगे। आपके plans नीचे हैं।",
    again: "WhatsApp फिर से खोलें",
    errors: {
      phoneMissing: "कृपया अपना WhatsApp नंबर लिखिए, ताकि Dr. Kapil आपका plan भेज सकें।",
      phoneInvalid: "यह नंबर सही नहीं लग रहा। कृपया 10 अंक जाँचिए।",
      email: "यह email सही नहीं लग रहा। ठीक कीजिए या ख़ाली छोड़िए।",
      tooMany: "बहुत बार कोशिश हुई। एक मिनट रुककर फिर कोशिश कीजिए।",
    },
  },
  share: {
    title: "अपना Brain Type share कीजिए",
    image: "मेरा result card share करें",
    download: "Report image download करें",
    whatsapp: "WhatsApp पर share करें",
  },
  offer: {
    reviewsTitle: "असली learners, असली बदलाव",
    stripTitle: "असली students की reading speed, पहले → बाद में:",
    plansTitle: "अपना Quantum Speed Reading plan चुनिए",
    recommended: "Recommended",
    selfName: "Self-paced",
    selfSub: "सभी 7 classes recorded · 30 दिन app practice",
    liveName: "Live batch",
    liveSub: "Dr. Kapil के साथ 7 live classes · 30 दिन app practice",
    oneTime: "एक बार",
    selfCta: "Self-paced शुरू करें ₹2,999",
    liveCta: "Live Batch join करें",
    whatsapp: "WhatsApp पर बात करें",
    batch: (date, seats) =>
      seats === null
        ? `अगला live batch: ${date}`
        : `अगला live batch: ${date} · ${seats} seats बाकी`,
    guaranteeLink: "पूरी शर्तें देखें",
    faqTitle: "सवाल-जवाब",
    faq: [
      {
        q: "रोज़ कितने मिनट?",
        a: "रोज़ 10–15 मिनट app practice, और 7 classes (live या recorded)।",
      },
      {
        q: "किस उम्र के लिए?",
        a: "Class 5 से students, college students, exam की तैयारी करने वाले और working professionals.",
      },
      {
        q: "Online या offline?",
        a: "Online: Zoom पर classes (या recorded) और किसी भी फ़ोन पर app में practice.",
      },
      {
        q: "Results Guarantee क्या है?",
        a: "अगर आप सभी 30 दिन और 7 classes पूरी करते हैं, दोनों reading tests देते हैं, और Day 30 पर न effective reading speed बढ़ी न retention, तो पूरा refund.",
      },
      {
        q: "Payment के बाद क्या होगा?",
        a: "जिस email से payment करेंगे, उसके लिए app तुरंत unlock हो जाएगा, और हमारी team WhatsApp पर welcome और अगले steps भेजेगी।",
      },
    ],
    retake: "Brain Unlock करें",
  },
  v2: {
    welcomeTitle: "5 मिनट में अपने दिमाग़ की 3 superpowers जगाइए",
    welcomeSub: "Speed · Memory · Focus. अपना पहले → अब ख़ुद देखिए।",
    trust: "Dr. Kapil Dev Sharma · 15 साल professor · 12+ साल mind coach",
    soundTip: "🎧 आवाज़ चालू रखिए",
    start: "शुरू करें",
    steps: ["⚡ Speed", "🧠 Memory", "🎯 Focus"],
    speedIntro: {
      title: "इसे अपनी सामान्य गति से पढ़िए",
      hint: "जैसे आप हमेशा पढ़ते हैं, एक बार पढ़िए। फिर 'पढ़ लिया' दबाइए। उसके बाद एक आसान सवाल।",
      go: "पढ़ना शुरू करें",
    },
    memoryIntro: {
      title: "5 शब्द याद रखिए",
      hint: "हर शब्द 2 सेकंड दिखेगा। जितने हो सकें, याद रखिए।",
      go: "शब्द दिखाइए",
    },
    focusIntro: {
      title: "1 से 16 तक क्रम से दबाइए",
      hint: "जितनी जल्दी हो सके। 3-2-1 के बाद घड़ी चलेगी।",
      go: "शुरू!",
    },
    memoryRecap: (n) => `आपको 5 में से ${n} याद रहे। अब राज़ सुनिए।`,
    skipBack: "Bonus छोड़ें",
    resultTitle: "आपका Brain Test नतीजा",
    resultLine:
      "ये सिर्फ़ 5 मिनट थे। Dr. Kapil से अपना personal 30-दिन का plan WhatsApp पर पाइए।",
    fair: "हर “अब” में नए शब्द और नया passage थे, ताकि बदलाव सिर्फ़ technique से आए।",
    qrHint: "Computer पर हैं? WhatsApp खोलने के लिए phone से यह scan कीजिए।",
    hello: "नमस्ते {name} जी 🙏",
    autoSending: "आपका report WhatsApp पर भेजा जा रहा है…",
    autoSent: "✅ {name} जी, आपका report card आपके WhatsApp पर भेज दिया है",
    autoSentSub: "WhatsApp खोलिए — Dr. Kapil का आपके लिए अगला कदम वहीं है।",
    openWhatsApp: "WhatsApp खोलें",
  },
  error: "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।",
};

export const buCopy: Record<"en" | "hi", BuCopy> = { en, hi };
