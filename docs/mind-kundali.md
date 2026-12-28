# Mind Kundali

`/mind-kundali` (English) and `/hi/mind-kundali` (Hindi).

- **Runs on its own.** Plain scripts in `public/mind-kundali`. No AI, no paid service, no monthly key. Planet positions: `astronomy.js` (MIT). Birth details never leave the phone.
- **Change words:** Hindi in `arth.js` and `phal.js`, English in `en.js`. Keep both files the same shape.
- **Change settings:** the top of `app.js` (`SET`): `reportFree`, `price`, `session`, WhatsApp number, class link.
- **Birth places:** `p/*.csv` (post offices + towns, name|district|state|PIN|lat|lon|type|approx). A village that is not in the list can still be typed; the nearest town gives the coordinates.
- **Numbers people give:** saved in `site_leads` with `source = 'mind-kundali'` (`batch` = the concern). Seen at `/admin/seat-leads`, with an email for each. No database change is needed.
- **Bands that lead to it:** `MindKundaliBand` on the home page, `/personal-sessions` and `/mind-assessment`. Not on `/4-day-class` (owner's rule: that page mentions nothing else).
