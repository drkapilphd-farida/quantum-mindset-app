// Words of the "Book your seat" form. One button name across the whole site: "Book your seat"
// (the owner's rule, Dec 2026), in English and Hindi alike.

export type Lang = 'en' | 'hi'

export const BOOK_YOUR_SEAT = 'Book your seat'

export const SEAT_COPY = {
  en: {
    title: 'Book your seat',
    sub: '4 live nights · Zoom · Pay As You Wish',
    name: 'Your name',
    phone: 'WhatsApp number',
    phoneHint: '10-digit mobile number',
    submit: 'Book your seat',
    sending: 'Sending…',
    note: "We'll send the Zoom link on WhatsApp.",
    close: 'Close',
    doneTitle: 'Your seat is reserved.',
    doneText: "We'll message you on WhatsApp with the Zoom link.",
    doneWhatsApp: 'Message us on WhatsApp',
    errors: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid 10-digit WhatsApp number.',
      generic: 'Something went wrong. Please try again.',
    },
  },
  hi: {
    title: 'Book your seat',
    sub: '4 Live रातें · Zoom · Pay As You Wish',
    name: 'आपका नाम',
    phone: 'WhatsApp नंबर',
    phoneHint: '10 अंकों का मोबाइल नंबर',
    submit: 'Book your seat',
    sending: 'भेज रहे हैं…',
    note: 'Zoom link हम WhatsApp पर भेजेंगे।',
    close: 'बंद करें',
    doneTitle: 'आपकी seat रख ली गई है।',
    doneText: 'Zoom link हम WhatsApp पर भेजेंगे।',
    doneWhatsApp: 'WhatsApp पर message करें',
    errors: {
      name: 'कृपया अपना नाम लिखिए।',
      phone: 'कृपया 10 अंकों का सही WhatsApp नंबर लिखिए।',
      generic: 'कुछ गड़बड़ हो गई। कृपया फिर से कोशिश कीजिए।',
    },
  },
} as const satisfies Record<Lang, unknown>
