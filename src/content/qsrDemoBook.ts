// The small book inside the "try it yourself" demo on /programs/quantum-speed-reading.
// Written for the demo: short pages whose key words keep returning, and one useful answer to find.

import type { QsrLang } from './qsrPage'

export type DemoPage = { title: string; text: string; /** The page in one line, printed large at its foot. */ key: string }

export type Demo = {
  book: { title: string; author: string; pages: readonly DemoPage[] }
  /** Words that keep returning in the book, and words that are nowhere in it. */
  words: { real: readonly string[]; decoy: readonly string[] }
  /** page: index of the page that holds the answer; mark: the words to light up there. */
  question: { q: string; page: number; mark: string; options: readonly string[]; answer: number }
}

const BOOK_HI: Demo['book'] = {
  title: 'याद का राज़',
  author: 'Mind Ur Mind',
  pages: [
    { title: 'हम भूलते क्यों हैं?', text: 'दिन भर में हम हज़ारों बातें देखते हैं। दिमाग सबको नहीं रखता। वह उसी बात को याद रखता है, जिस पर ध्यान गया हो। बाकी बातें चुपचाप निकल जाती हैं।', key: 'ध्यान नहीं, तो याद नहीं' },
    { title: 'पहला दरवाज़ा: ध्यान', text: 'ध्यान याद का पहला दरवाज़ा है। पढ़ते समय फोन दूर रखिए। एक समय में एक ही काम कीजिए। जहाँ ध्यान टिकता है, वहीं याद बनती है।', key: 'ध्यान से याद' },
    { title: 'शब्द नहीं, चित्र', text: 'दिमाग को चित्र पसंद हैं। "नदी" पढ़ते ही मन में बहता पानी देखिए। हर ज़रूरी बात का एक चित्र बनाइए। चित्र बन गया, तो याद भी बन गई।', key: 'चित्र से याद' },
    { title: 'अजीब चित्र टिकते हैं', text: 'चित्र जितना मज़ेदार होगा, याद उतनी पक्की होगी। हाथी को चश्मा पहना दीजिए। पहाड़ को हँसा दीजिए। ऐसे चित्र पर ध्यान अपने आप जाता है।', key: 'मज़ेदार चित्र' },
    { title: 'पुराने से नया जोड़िए', text: 'नई बात अकेली हो, तो खो जाती है। उसे किसी पुरानी याद से जोड़ दीजिए। नया नाम किसी दोस्त से, नई तारीख़ किसी जन्मदिन से।', key: 'नया + पुरानी याद' },
    { title: 'किताब बंद कीजिए', text: 'पढ़ने के बाद किताब बंद कीजिए और अपने शब्दों में सुनाइए। जो बोल पाए, वह याद है। जो अटक गया, वहाँ फिर ध्यान दीजिए।', key: 'ध्यान से सुनाइए' },
    { title: 'गलती से मत डरिए', text: 'याद करते हुए अटकना बुरा नहीं है। अटकने के बाद जो जवाब मिलता है, वह ज़्यादा टिकता है। कोशिश ही याद को मज़बूत करती है।', key: 'कोशिश से याद' },
    { title: 'दोहराव का जादू', text: 'एक दिन में दस बार पढ़ने से अच्छा है, थोड़ा-थोड़ा कई दिन पढ़ना। दोहराव के बीच का समय याद को गहरा करता है।', key: 'दोहराव से याद' },
    { title: 'तीन दिन याद रखिए', text: 'पढ़ी हुई बात का दोहराव कीजिए: अगले दिन, तीसरे दिन और सातवें दिन। बस ये तीन छोटे दोहराव। फिर वह बात लंबे समय तक साथ रहती है।', key: 'तीन दोहराव' },
    { title: 'नींद भी पढ़ाई है', text: 'नींद में दिमाग दिन भर की बातें सजाता है। अच्छी नींद के बाद याद साफ़ होती है। रात भर जागकर पढ़ना उल्टा पड़ता है।', key: 'नींद से याद' },
    { title: 'सोने से पहले पाँच मिनट', text: 'सोने से पहले दिन की तीन ज़रूरी बातें मन में दोहराइए। हर बात का चित्र देखिए। फिर नींद को अपना काम करने दीजिए।', key: 'चित्र, फिर नींद' },
    { title: 'शांत मन, साफ़ याद', text: 'घबराहट में आती हुई बात भी नहीं आती। तीन धीमी साँसें लीजिए। मन शांत होते ही ध्यान लौटता है, और याद भी।', key: 'शांत मन, ध्यान' },
    { title: 'किसी को सिखाइए', text: 'जो सीखा, उसे घर में किसी को समझाइए। सिखाते हुए दोहराव भी होता है और समझ भी बढ़ती है। छोटे बच्चे सबसे अच्छे सवाल पूछते हैं।', key: 'सिखाइए, याद रखिए' },
    { title: 'आज से शुरू', text: 'ध्यान से पढ़िए, चित्र बनाइए, दोहराव कीजिए और पूरी नींद लीजिए। याद कोई तोहफ़ा नहीं, एक अभ्यास है। और अभ्यास आज से शुरू हो सकता है।', key: 'ध्यान · चित्र · नींद' },
  ],
}

const WORDS_HI: Demo['words'] = { real: ['याद', 'ध्यान', 'चित्र', 'नींद'], decoy: ['रेलगाड़ी', 'छाता', 'क्रिकेट', 'बाज़ार'] }

const QUESTION_HI: Demo['question'] = {
  q: 'पढ़ी हुई बात किन तीन दिनों पर दोहरानी है?',
  page: 8,
  mark: 'अगले दिन, तीसरे दिन और सातवें दिन',
  options: ['सिर्फ़ परीक्षा से पहले', 'अगले, तीसरे और सातवें दिन', 'हर घंटे, पूरे दिन', 'एक महीने बाद'],
  answer: 1,
}

const BOOK_EN: Demo['book'] = {
  title: 'The Secret of Memory',
  author: 'Mind Ur Mind',
  pages: [
    { title: 'Why do we forget?', text: 'We see thousands of things every day. The mind does not keep them all. What got your attention stays in memory. The rest slips away quietly.', key: 'No attention, no memory' },
    { title: 'The first door', text: 'Attention is the first door to memory. Keep your phone away while you read. Do one thing at a time. Where attention rests, memory forms.', key: 'Attention first' },
    { title: 'Pictures, not words', text: 'The mind loves a picture. Read "river" and see the water flowing. Make one picture for each main point. The picture brings the memory back.', key: 'Picture to memory' },
    { title: 'Odd pictures stay', text: 'The funnier the picture, the stronger the memory. Put glasses on an elephant. Make a mountain laugh. Such a picture holds your attention.', key: 'A funny picture' },
    { title: 'Join new to old', text: 'A new fact alone gets lost. Tie it to an old memory. Link a new name to a friend, and a new date to a birthday you know.', key: 'New + old memory' },
    { title: 'Close the book', text: 'After reading, close the book and tell it in your own words. What you can say is in your memory. Where you get stuck, give more attention.', key: 'Tell it with attention' },
    { title: 'Don’t fear mistakes', text: 'Getting stuck is not bad. An answer that comes after a struggle stays longer. The effort itself makes the memory strong.', key: 'Effort builds memory' },
    { title: 'The magic of repeating', text: 'Reading a little on many days beats reading ten times in one day. The gap between two readings makes the memory deeper.', key: 'Repeat for memory' },
    { title: 'Remember three days', text: 'Repeat what you read on the next day, the third day and the seventh day. Just three short rounds. Then it stays with you for long.', key: 'Three short rounds' },
    { title: 'Sleep is study too', text: 'In sleep the mind sorts the day. After good sleep, memory is clear. Staying up all night to study works against you.', key: 'Sleep for memory' },
    { title: 'Five minutes before bed', text: 'Before sleep, go over three main points of the day. See a picture for each one. Then let sleep do its work.', key: 'Picture, then sleep' },
    { title: 'Calm mind, clear memory', text: 'When you panic, even known answers hide. Take three slow breaths. As the mind calms, attention returns, and so does memory.', key: 'Calm brings attention' },
    { title: 'Teach someone', text: 'Explain what you learnt to someone at home. Teaching repeats it and makes it clearer. Small children ask the best questions.', key: 'Teach and remember' },
    { title: 'Start today', text: 'Read with attention, make a picture, repeat, and get full sleep. Memory is not a gift. It is a practice, and it can start today.', key: 'Attention · Picture · Sleep' },
  ],
}

const WORDS_EN: Demo['words'] = { real: ['Memory', 'Attention', 'Picture', 'Sleep'], decoy: ['Train', 'Umbrella', 'Cricket', 'Market'] }

const QUESTION_EN: Demo['question'] = {
  q: 'On which three days should you repeat what you read?',
  page: 8,
  mark: 'the next day, the third day and the seventh day',
  options: ['Only before an exam', 'The next, third and seventh day', 'Every hour, all day', 'After one month'],
  answer: 1,
}

export const QSR_DEMO: Record<QsrLang, Demo> = {
  hi: { book: BOOK_HI, words: WORDS_HI, question: QUESTION_HI },
  en: { book: BOOK_EN, words: WORDS_EN, question: QUESTION_EN },
}
