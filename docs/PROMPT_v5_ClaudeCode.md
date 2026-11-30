# Claude Code prompt v5 — पुराना design वापस, 2 नए पेज (VS Code में पूरा paste करें)

(पहले `LAB_PAGE_v5.md` को repo के `docs/` फ़ोल्डर में रख दें। `docs/BRIEF_v4.md` और `docs/COPY_v4.md` वहाँ पहले से हैं।)

---

`positioning-rework` branch पर आज बना नया design **रिजेक्ट** हो गया है। वह बहुत सादा है: न फ़ोटो हैं, न फ़ायदे दिखते हैं, न presentation है। अब हम **पुरानी website का design वापस** ला रहे हैं और उसी design में बदलाव करेंगे।

## 0. Branch

1. `main` पर जाओ। वहाँ आज से पहले वाली live website का code होना चाहिए। अगर `main` में वह नहीं है, तो `git log` से positioning-rework शुरू होने से पहले का आख़िरी commit ढूँढो।
2. उसी जगह से नई branch बनाओ: `git checkout -b v5-old-design`।
3. `positioning-rework` से ये चीज़ें इस branch में ले आओ: `content/settings.ts` (तारीखें, सीटें, Razorpay env), Meta Pixel वाला code, और `/thank-you` पेज की logic। इसके अलावा उसका कोई भी layout या style मत लाना।

## 1. Design का नियम

- पुरानी साइट के रंग, फ़ॉन्ट, header, footer, buttons, cards और spacing ही इस्तेमाल करो। नए पेज भी उसी design system में बनेंगे, ताकि पूरी साइट एक जैसी लगे।
- नए पेज **visual और भरे हुए** होने चाहिए: हर बड़े सेक्शन में फ़ोटो या आइकन हो, फ़ायदों के कार्ड हों, रंगीन नंबर वाले step cards हों, desktop पर price card sticky रहे, और हर 2–3 सेक्शन के बाद CTA आए।
- फ़ोटो: `public/` में जो असली वर्कशॉप फ़ोटो और डॉ. कपिल के portrait हैं, वही लगाओ। stock फ़ोटो नहीं चलेगी।
- मोबाइल-फर्स्ट रखो, बटन मोबाइल पर पूरी चौड़ाई के हों, और स्टिकी "₹999 · Book my seat" + WhatsApp बार हो।

## 2. Page 1 — `/intuition-lab` (सबसे पहले बनाना है, कल सुबह इसी का broadcast जाएगा)

- सारा content `docs/LAB_PAGE_v5.md` से लो, EN और HI दोनों, सेक्शन ① से ⑫ तक उसी क्रम में।
- घड़ी वाला एजेंडा `docs/COPY_v4.md` "पेज 1" ⑤ से लो, accordion में।
- FAQ के जवाब `docs/COPY_v4.md` "पेज 5" से लो।
- **Reviews सेक्शन तब तक छिपा रहेगा जब तक मैं 6 सही YouTube लिंक न दूँ।** Sharp Brain या QSR का कोई रिव्यू इस पेज पर नहीं आना चाहिए। लिंक आने पर हर वीडियो के नीचे नाम · शहर · प्रोग्राम लिखना है।
- बटन: `settings.pay.labFull` (₹999) और `settings.pay.labSplit` (₹500)। कोई env var खाली हो तो बटन WhatsApp पर जाए।

## 3. Page 2 — 21-Day Online Retreat

- Route: पुरानी साइट में `/online-retreat` पेज है तो उसी को बदलो। `/retreat-21` से उस पर 301 redirect लगाओ।
- Content का आधार `docs/COPY_v4.md` "पेज 3" है, लेकिन presentation Lab पेज जैसा भरा हुआ हो:
  - **Hero:** बाएँ H1 और sub, दाएँ डॉ. कपिल या रिट्रीट की फ़ोटो। Badge: Live on Zoom · 21 Dec 2026 – 8 Jan 2027 · Mon–Fri 8–10 PM।
  - **"What changes in 21 days"** — 6 फ़ायदे कार्ड (EN नीचे; हिंदी में वफ़ादार अनुवाद करो):
    1. A quieter mind — overthinking and stress settle in week 1.
    2. Calmer evenings, a steadier routine — a simple wind-down practice every weekday.
    3. Chakra and aura, experienced — not just read about.
    4. Intuition you can rely on — practised daily for three weeks.
    5. Deeper meditation — samadhi, kundalini and astral, step by step, with guidance.
    6. You won't do it alone — a pod of five, backup calls, lifetime recordings.
  - **3 हफ्ते** = 3 रंगीन कार्ड (Week 1 The noise · Week 2 The capacity · Week 3 The depth), हर कार्ड में 4 बुलेट और वीकेंड का काम। साथ में Week 3 वाला नोट।
  - **एक शाम कैसे चलती है:** 40 / 50 / 20 / 10 मिनट, एक timeline bar के रूप में।
  - **कीमत:** 3 price cards — Week 1 ₹3,999 (10 सीट) · Two weeks ₹6,999 (10 सीट) · **All 21 days ₹9,999 — Most chosen** (20 सीट, highlight)। Full वाले कार्ड में क्या-क्या मिलता है उसकी टिक-list हो। जो tier भर जाए वह "Full" दिखे।
  - Graduate वाली लाइन, "Why people finish", "Who it's wrong for", refund, सुरक्षा लाइन और FAQ 7 — सब COPY_v4 से।
  - डॉ. कपिल वाला guide सेक्शन वही रखो जो Lab पेज पर है।

## 4. Home `/` — पुराना home ही रहेगा, बस ये बदलाव करने हैं

1. **Hero को बदलो:** H1 "You already know. You just don't trust it." / "आपको पहले से पता है। भरोसा नहीं है बस।", sub Lab पेज वाली, CTA "Book my seat — ₹999" → `/intuition-lab`, और साथ में तारीख 12–14 December।
2. **Programs सेक्शन** — 6 कार्ड, इसी क्रम में, सबमें तारीख और कीमत दिखे:
   - Intuition Lab — 12–14 Dec 2026 — ₹999 → `/intuition-lab`
   - Mumbai 2-day workshop — 19–20 Dec 2026 — ₹1,000 से सीट बुक → WhatsApp
   - 21-Day Online Retreat — 21 Dec 2026 – 8 Jan 2027 — ₹3,999 से → retreat पेज
   - Lonavala residential — 4–8 Jan 2027 — 4 दिन, 10 सीट, ₹24,999, stay + food — ₹5,000 से बुक → WhatsApp
   - Rishikesh residential — 14–19 Mar 2027 — 5 दिन, 10 सीट, ₹31,000, stay + food — ₹5,000 से बुक → WhatsApp
   - One-to-one — सिर्फ़ उनके लिए जिन्होंने workshop या 21 दिन किया है → WhatsApp
3. **QSR / Sharp Brain** को home के मुख्य हिस्से से हटाओ। उसका नीचे एक छोटा सेक्शन या सिर्फ़ फुटर लिंक रहे। EEG और school form home पर नहीं रहेंगे।
4. Offline शहरों की लाइन: "Mumbai first, then Pune, Ahmedabad and Vadodara."
5. पुराने home के जो अच्छे हिस्से हैं (फ़ोटो, about, reviews) वे रखो। बस reviews में Sharp Brain/QSR वाले हटाओ, या उन्हें उन्हीं के सेक्शन में रखो।

## 5. पूरी साइट पर तथ्य

- हर जगह: शिक्षण **2014** से (कोई "Since 2015" नहीं), **10,000+** लोग (कोई "20,000" नहीं), **500+** वर्कशॉप, PhD English Literature, 15 साल प्रोफ़ेसर, 12 साल माइंड कोचिंग।
- "300+" कहीं न लिखो, जब तक मैं सही गिनती न दूँ।
- WhatsApp हर जगह `919173943555`। फुटर में: "Coaching and practice — not medical care."
- ये शब्द नहीं आने चाहिए: guaranteed, magical, life-changing, instant, 100%, और trading की कमाई का कोई दावा।

## 6. क्रम और रिपोर्ट

1. `/intuition-lab` + `/thank-you` + payment → deploy → मुझे live URL दो **(आज, सबसे पहले)**
2. Retreat पेज → deploy
3. Home के बदलाव → deploy
4. 301 redirects (BRIEF_v4 §6 + `/retreat-21` → retreat पेज), sitemap, Purchase event (BRIEF_v4 §8)

हर deploy से पहले `Since 2015`, `20,000`, `300+`, `95401` के लिए grep करो, और 375px मोबाइल पर screenshot लेकर जाँचो। हर कदम के बाद तीन लाइन में रिपोर्ट दो: क्या बना, URL, और कोई रुकावट।
