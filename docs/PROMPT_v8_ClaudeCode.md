# Claude Code prompt v8 — नई copy + असली workshop फ़ोटो (branch `v6-old-site`)

(`COPY_v8.md` को repo के `docs/` फ़ोल्डर में रख दें।)

---

डॉ. कपिल को site की copy कमज़ोर लगी: दर्द और हल साफ़ नहीं दिखते, फ़ोटो कम हैं और बार-बार वही हैं। अब `docs/COPY_v8.md` के हिसाब से **शब्द और फ़ोटो** बदलने हैं। design, रंग, header, footer, बटन, तारीखें, कीमतें और payment links वैसे ही रहेंगे।

## 1. फ़ोटो तैयार करो

1. सारी फ़ोटो `/Volumes/Crucial X9/workshop-photos/` में हैं (external drive)। COPY_v8 की "फ़ोटो की list" में 24 files हैं, सिर्फ़ वही लेनी हैं।
2. हर फ़ोटो को इस तरह तैयार करो:
   - HEIC को खोलो और orientation (EXIF rotate) ठीक करो।
   - लंबी तरफ़ 1600px, WebP quality 80 में बदलो।
   - **सारा EXIF/GPS data हटाओ।** ये फ़ोटो लोगों के घर या venue की location बता सकती हैं।
   - Repo में `public/images/workshops/p-000.webp`, `p-002.webp` … नाम से रखो।
3. हर फ़ोटो पर alt text लगाओ, COPY_v8 की "क्या है" वाली कॉलम से (जैसे "Participants meditating with eyes closed at a Mind Ur Mind workshop")।
4. Hero और ऊपर वाली फ़ोटो `priority` से load हों, बाकी lazy। मोबाइल पर `sizes` सही रखो, ताकि छोटा version load हो।
5. एक contact sheet बनाकर `MindUrMind/v8 screenshots/photos-check.jpg` में रखो, ताकि मैं देख सकूँ कि हर फ़ोटो सीधी है, ठीक से crop हुई है और धुंधली नहीं है।

## 2. शब्द बदलो

- COPY_v8 के सेक्शन 1–6 के हिसाब से Home, `/intuition-lab`, `/online-retreat`, `/residential-retreats`, `/mumbai-workshop` और `/overthinking-course` के जिन सेक्शन का नाम उसमें है, सिर्फ़ उनके शब्द बदलो। EN और HI दोनों।
- **दो नए सेक्शन बनाने हैं:**
  - Home: "Moments from our workshops" — 6 फ़ोटो का grid, caption के साथ।
  - Residential: "Why doesn't meditation stick at home?" — hero के ठीक बाद।
- **Lab पेज का "पहले → बाद" वाला सेक्शन:** पुराने "What changes for you" के 6 कार्ड की जगह 4 पंक्तियाँ आएँगी। बाईं तरफ़ धूसर "पहले", बीच में तीर, दाईं तरफ़ हरा "बाद"। मोबाइल पर ये ऊपर-नीचे दिखें।
- **दर्द वाले कार्ड (Lab और Retreat):** heading 18–20px, bold, गहरे रंग में। नीचे की लाइन 15–16px। हल्के धूसर रंग के छोटे अक्षर नहीं चलेंगे।
- **Bridge वाली लाइन** (दर्द के बाद, "यह आपकी कमज़ोरी नहीं है…" और "21 दिन क्यों?"): गहरे नीले बैकग्राउंड पर, सफ़ेद, बड़े अक्षरों (22–26px) में, बीच में। यह पेज का "रुकने वाला पल" है।
- **फ़ोटो कहाँ लगेगी:** हर सेक्शन में COPY_v8 में लिखी हुई ही। एक पेज पर एक फ़ोटो दो बार नहीं आनी चाहिए। पुरानी नारंगी कपड़ों वाली hall की फ़ोटो (जो Online Retreat hero और Lonavala कार्ड दोनों में थी) हटा दो।

## 3. जाँच और deploy

1. Local पर बनाकर इन पेजों के screenshots `MindUrMind/v8 screenshots/` में रखो: home, lab, lab-hi, online-retreat, residential, mumbai — desktop और mobile, पहली स्क्रीन और पूरा पेज।
2. Grep करो: `Since 2015`, `20,000`, `300+`, `95401`, `guaranteed`, `100%`।
3. मुझे बताओ, deploy मेरी मंज़ूरी के बाद ही होगा।
4. Lighthouse mobile पर LCP 2.5s से कम होना चाहिए। फ़ोटो की वजह से पेज धीमा न हो।
