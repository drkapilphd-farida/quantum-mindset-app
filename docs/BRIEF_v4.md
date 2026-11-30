# BRIEF v4 — mindurmind.org.in (लॉन्च बिल्ड) — Claude Code के लिए

> **पहला निर्देश:** v4 अंतिम है। v1, v2 और v3 अब लागू नहीं हैं, यह उनकी जगह लेता है। साथ में दी गई `COPY_v4.md` फ़ाइल में हर पेज के सारे शब्द हैं, EN और HI दोनों। पेज बनाते समय उसके **"पेज 1" से "पेज 6"** तक के सेक्शन और **"ग्लोबल"** सेक्शन की टेबलें ही शब्दों का स्रोत हैं। उनमें जो लिखा है वही लगाना, अपनी तरफ़ से कोई शब्द, सेक्शन, कीमत, बैज, टेस्ट या प्रोग्राम मत जोड़ना। `COPY_v4.md` के पहले चार सेक्शन (फ़ैसला, विरोधाभास, फ़ैसले, लॉन्च प्लान) planning notes हैं: उन्हें सिर्फ़ संदर्भ के लिए पढ़ना, साइट पर नहीं डालना।
>
> Repo: `drkapilphd-farida/quantum-mindset-app` · branch `positioning-rework` · deploy: Google Cloud Run (Mac से)।

---

## 1. एक लाइन में

साइट का एक ही काम है: **₹999 की 3-शाम Intuition Lab की सीट बेचना।** फिर हर पेज 21-दिन रिट्रीट की तरफ़ खींचता है। दिसंबर का पहला बैच (12–14 दिसंबर) सिर्फ़ पुरानी WhatsApp लिस्ट से भरेगा, उस महीने कोई ऐड नहीं चलेगा। **डेडलाइन:** Intuition Lab का पेज, उसका checkout और `/thank-you` 7 दिसंबर तक live हों। 21-दिन का पेज 14 दिसंबर तक live हो, क्योंकि उसी रात graduate offer जाएगा।

## 2. लॉक्ड तथ्य (हर जगह एक ही, कोई दूसरा रूप नहीं)

| तथ्य | सही रूप | साइट पर कहीं नहीं दिखना चाहिए |
|---|---|---|
| शिक्षण शुरू | **2014** | "Since 2015", "2015 से" (QSR वाले पुराने पेज भी जाँचें) |
| सिखाए गए लोग | **10,000** | "20,000" (वह पुरानी लीड की गिनती है) |
| वर्कशॉप | **500+** | — |
| प्रोफ़ेसर | **15 साल** · PhD English Literature | — |
| हिमालय | 2016, पूरा साल | — |
| Telepathy वर्कशॉप शुरू | 2017 | — |
| वीडियो रिव्यू | सिर्फ़ CMS का `REVIEW_COUNT` | "300+" या कोई भी गोल किया हुआ नंबर |
| WhatsApp | +91 91739 43555 (`wa.me/919173943555`) | 95401 23161 |
| ईमेल | info@mindurmind.org.in | — |
| शहर | होम ⑫ में ठीक यही लाइन: "Mumbai first, then Pune, Ahmedabad and Vadodara." | Vadodara इस लाइन के बाहर कहीं नहीं; हैडर या फुटर में कोई शहर नहीं |

## 3. प्रोडक्ट और कीमतें (लॉक्ड)

| प्रोडक्ट | कीमत | सीट | तारीख |
|---|---|---|---|
| Intuition Lab — 3 शाम, 8:00–10:30 PM IST | ₹999 (या ₹500 + ₹499, दूसरा हिस्सा शाम 2 से पहले) | 30 | बैच 1: 12–14 दिसंबर 2026 (शनि–सोम) — CMS `LAB_NEXT_DATE` |
| 21-दिन — Week 1 only | ₹3,999 | 10 | बैच 1: सोम 21 दिसंबर 2026 – शुक्र 8 जनवरी 2027, 15 शाम, Mon–Fri 8–10 PM |
| 21-दिन — Two weeks | ₹6,999 | 10 | बैच 1: सोम 21 दिसंबर 2026 – शुक्र 8 जनवरी 2027 |
| 21-दिन — Full 21 days | ₹9,999 ("Most chosen") | 20 | बैच 1: सोम 21 दिसंबर 2026 – शुक्र 8 जनवरी 2027 |
| Graduate offer (सिर्फ़ Lab के खरीदार) | Week 1 ₹2,499 | Week-1 की 10 सीटों में से | Lab की शाम 3 के बाद 48 घंटे (बैच 1: 14 दिसंबर रात से) |
| Lonavala residential | ₹24,999, 4 दिन, stay + food शामिल | 10 | 4–8 जनवरी 2027 · check-in 4 जनवरी · check-out 8 जनवरी 11 AM (CMS `LONAVALA_DATES`) |
| Rishikesh residential | ₹31,000, 5 दिन, stay + food शामिल | 10 | 14–19 मार्च 2027 · check-in 14 मार्च 1 PM तक · check-out 19 मार्च 11 AM (CMS `RISHIKESH_DATES`) |
| दोनों residential | ₹5,000 से सीट बुक, booking अभी से खुली | | |
| Mumbai offline 2-दिन | ₹1,000 से सीट | 40 | 19–20 दिसंबर 2026 (शनि–रवि), CMS `MUMBAI_DATES`; वेन्यू सिर्फ़ WhatsApp पर |

**सीट लॉजिक (कोड में):**
- 21-दिन के हर बैच में 40 सीट हैं, जो तीन अलग-अलग पूल हैं: 10 / 10 / 20। जो पूल भर जाए उसका बटन "Full" हो जाए और बंद हो जाए। पूल आपस में शिफ़्ट नहीं होते।
- Graduate ₹2,499 का लिंक साइट पर public नहीं है। यह सिर्फ़ WhatsApp template `graduate_offer` से जाता है, एक टोकन वाले Razorpay लिंक के रूप में जो 48 घंटे में expire हो जाता है। यह Week-1 पूल की ही सीट लेता है।
- Lonavala और Rishikesh की साइट पर कोई Razorpay checkout नहीं होगा। बटन "Book on WhatsApp" है, और ₹5,000 का लिंक बातचीत में भेजा जाएगा।
- `[date]`, `[seats]`, `LONAVALA_DATES`, `RISHIKESH_DATES`, `MUMBAI_DATES` और `REVIEW_COUNT` CMS से आएँगे। इनमें से कोई भी कोड में hard-code मत करना।

## 4. पेज (6 + पुराना /schools)

```
/              Home            → COPY_v4 "पेज 1"
/intuition-lab ₹999            → "पेज 2"   (ट्रेडर ऐड का लैंडिंग)
/retreat-21    21 दिन           → "पेज 3"
/about                         → "पेज 4"
/faq           10 सवाल + refund → "पेज 5"
/thank-you     noindex          → "पेज 6"
/404                            → "पेज 6" की 404 पंक्तियाँ
/privacy /terms                 → "पेज 6" की सूची के हिसाब से छोटे, डिज़ाइन रहित पेज
/schools       पुराना, noindex, नैविगेशन में नहीं, सिर्फ़ फुटर लिंक
```

इनके अलावा कोई नया पेज नहीं बनेगा। Offline, Lonavala, Rishikesh, one-to-one और reviews के अलग पेज नहीं होंगे, ये सब होम ⑫ में तीन ब्लॉक के रूप में रहेंगे।

**नैविगेशन:** `Intuition Lab ₹999` · `21-day Retreat` · `About` · `FAQ` + हरा बटन `Book my seat`। ऊपर दाएँ `EN | हिंदी`।

**होम से हटाना है:** Sharp Brain block, EEG block, school form, कोई भी फ्री टेस्ट या फ्री क्लास।

**होम H1:** "You already know. You just don't trust it." / "आपको पहले से पता है। भरोसा नहीं है बस।"
**लैब H1:** "In the market, guessing doesn't work." / "मार्केट में अंदाज़ा काम नहीं करता।"

## 5. भाषा

- डिफ़ॉल्ट भाषा अंग्रेज़ी है। `?lang=hi` से पेज सीधे हिंदी में खुले, और चुनी गई भाषा localStorage में रहे (try/catch के साथ)।
- हिंदी वाला URL भी अलग से indexable होना चाहिए। `hreflang` en/hi की जोड़ी हर पेज पर हो।
- हिंदी में तकनीकी शब्द अंग्रेज़ी में ही रहें, ठीक वैसे जैसे COPY में लिखे हैं।
- वर्जित शब्द: guaranteed, magical, life-changing, instant, 100%, और कोई भी कमाई या trading नतीजे का दावा।

## 6. रीडायरेक्ट (301)

| पुराना | → |
|---|---|
| `online-retreat` | `/retreat-21` |
| `telepathy`, `telepathy-and-mind-reading`, `telepathy-mind-reading-offline`, `telepathycourse`, `telepathy-online-workshop`, `mind-assessment` | `/intuition-lab` |
| `personal-sessions`, `personalclass`, `clarity-session`, `rishikesh-retreat`, `corporate`, `partner` | `/` |
| `programs/sharp-brain`, `reading-memory-test` | `/schools` |
| 15 पुराने प्रोग्राम पेज | `/retreat-21` |

(`telepathy-mind-reading-offline` सिर्फ़ एक बार है, `/intuition-lab` पर।)

## 7. डिज़ाइन (v3 जैसा)

- रंग: इंक `#12100E` · पेपर `#FBF8F3` · हरा `#0F3D33` · मिट्टी `#B45309` · ग्रे `#6B6560`।
- फ़ॉन्ट: शीर्षक Fraunces + Noto Serif Devanagari; बॉडी Inter + Noto Sans Devanagari।
- साइज़: H1 44–56px (मोबाइल पर 30–34px); बॉडी 17–18px, line-height 1.65।
- लेआउट: 1120px, 8px ग्रिड, मोबाइल-फर्स्ट। बटन 52px ऊँचे, मोबाइल पर पूरी चौड़ाई के। हर पेज के ऊपर 3px की मिट्टी रंग की पट्टी।
- कोई पॉपअप, काउंटडाउन, शैडो, मल्टी-स्टेप फॉर्म, ब्लॉग या कैलकुलेटर नहीं।
- हर पेज की पहली स्क्रीन में कीमत, बटन और तारीख दिखें (टॉप बार इसमें गिना जाता है)।

## 8. पेमेंट और ट्रैकिंग

- **Razorpay:** UPI, कार्ड, और Lab के लिए दो हिस्सों में भुगतान (₹500 + ₹499)। 21-दिन के तीन tiers के अलग products हों, और graduate का अलग टोकन लिंक।
- **Purchase event दो जगह से भेजना है:**
  1. browser से, `/thank-you` पर (Pixel);
  2. server से, Razorpay webhook `payment.captured` पर (Meta CAPI)। इसमें असली `value` (999 / 500 / 3999 / 6999 / 9999 / 2499), `currency: INR` और `content_name` = product हो।
  - दोनों में एक ही `event_id` हो (Razorpay payment id), ताकि Meta दोहरी गिनती न करे। webhook signature verify करना ज़रूरी है।
- Funnel events: `ViewContent` → `Lead` (form submit / wa_click) → `Purchase`।
- Pixel दिसंबर से लगा रहे, भले उस महीने कोई ऐड न चल रहा हो।
- UTM और `ref` हर फॉर्म और हर पेमेंट के साथ सेव हों।
- Meta ऐड का UTM: `utm_source=meta&utm_medium=paid&utm_campaign=intuition_lab&utm_content={{ad.name}}`। ट्रेडर ऐड `/intuition-lab` पर जाएँगे, बाकी `/` पर, और हिंदी ऐड `?lang=hi` के साथ।

## 9. WhatsApp (Cloud API, +91 91739 43555)

- फॉर्म फ़ील्ड: `name`, `whatsapp`, `city`, `utm_*`, `ref`, `page`, `consent` (unchecked, लेबल COPY ग्लोबल से)। Submit करने पर webhook चले और template जाए।
- Templates: `booking_confirm` · `day_before` · `batch_list` · `refund_done` · `graduate_offer` (48h, ₹2,499, Week 1) · `retreat_prep` · `offline_dates` · `residential_booking` (Lonavala/Rishikesh, ₹5,000)।
- **किसी भी template का टेक्स्ट डॉ. शर्मा की मंज़ूरी के बिना live नहीं होगा।** कोड में placeholder रखो। Drafts अलग से आएँगे।
- हर पेज पर प्रीफ़िल डीप लिंक हो (COPY ग्लोबल)। जवाब का SLA: 10 मिनट, 9:00–21:00।

## 10. SEO / tech

- हर पेज पर एक H1 और क्रम से H2। Title 60 और description 155 अक्षर तक (COPY में दिए हुए)। canonical और hreflang दोनों।
- Schema: Organization, Person, Course (21-दिन), Event (Lab बैच), FAQPage (/faq के 10 सवाल)।
- sitemap बने। `/thank-you` और `/schools` noindex रहें।
- Next.js SSG, WebP इमेज, LCP < 2.5s, CLS < 0.1, फ़ोकस रिंग, AA कंट्रास्ट। हर इमेज पर alt हो।
- लॉन्च असेट: YouTube @innershiftWithDrKapil के असली रिव्यू क्लिप, और वर्कशॉप की असली फ़ोटो। 45s हीरो वीडियो अभी नहीं है, उसकी जगह असली फ़ोटो लगाओ और वीडियो का slot तैयार रखो।

## 11. सुरक्षा और कानूनी लाइनें (COPY से, जैसी हैं वैसी)

- फुटर: "Coaching and practice — not medical care."
- `/retreat-21` पर Week 3 वाली सुरक्षा लाइन, और /faq #5 (medication)।
- After रिव्यू का कैप्शन हर जगह: "Their words. Not a signal service." कोई "₹X कमाया" तभी लिखा जाए जब वीडियो में व्यक्ति खुद ऐसा कहे।
- Privacy/Terms की सूची COPY "पेज 6" में है। लॉन्च से पहले इन्हें वकील से check करवाना है।

## 12. Acceptance

- [ ] साइट अंग्रेज़ी में खुलती है; हिंदी पूरी अनुवादित है; `?lang=hi` काम करता है
- [ ] ठीक 6 पेज + /privacy /terms /404 + पुराना /schools (noindex, सिर्फ़ फुटर)
- [ ] होम पर Sharp Brain / EEG / school form / कोई फ्री टेस्ट नहीं
- [ ] होम H1 और लैब H1 ऊपर लिखे जैसे हैं
- [ ] "No free webinar. The door is ₹999." बैज हर पेज पर है
- [ ] तीनों शाम का 8:00–10:30 घड़ी वाला एजेंडा होम और लैब दोनों पर है
- [ ] "What you don't get" होम और लैब दोनों पर है, 21-दिन के लिंक के साथ
- [ ] 21-दिन पेज पर: 21 दिसंबर 2026 – 8 जनवरी 2027, 15 शाम, तीन tiers, 10/10/20 सीट-लॉजिक, वीकेंड काम, Week 3 नोट, सुरक्षा लाइन, 6-हफ्ते कैडेंस
- [ ] चारों शहर मौजूद: मुंबई, पुणे, अहमदाबाद, वडोदरा (होम ⑫ की शहर-लाइन); Lonavala ₹24,999/4 दिन और Rishikesh ₹31,000/5 दिन, 10-10 सीट, stay + food शामिल, ₹5,000 बुकिंग
- [ ] कहीं भी "Since 2015", "20,000" या "300+" नहीं; रिव्यू की गिनती सिर्फ़ `REVIEW_COUNT` से
- [ ] ₹999 में कोई रिकॉर्डिंग का वादा नहीं (/faq #6)
- [ ] सारे फॉर्म → webhook → template placeholder; UTM + ref सेव
- [ ] Purchase browser और server दोनों से जाता है, value के साथ, event_id से dedupe
- [ ] मोबाइल स्टिकी CTA; सभी alt; सभी 301

## 13. यह नहीं करना

1. सातवाँ पेज, नया प्रोग्राम या नई कीमत मत जोड़ना।
2. फ्री वेबिनार, फ्री टेस्ट या फ्री क्लास वापस मत लाना।
3. भाषा का क्रम मत पलटना, अंग्रेज़ी डिफ़ॉल्ट रहेगी।
4. 21 दिन को रोज़ का या वीकेंड सहित मत बनाना।
5. "What you don't get" सेक्शन मत हटाना।
6. COPY के शब्द मत बदलना। कोई शब्द टूटता या ग़लत लगे तो TODO comment छोड़ना, खुद मत लिखना।
7. तारीख, सीट या रिव्यू की गिनती खुद मत भरना।
8. WhatsApp template का टेक्स्ट live मत करना।
