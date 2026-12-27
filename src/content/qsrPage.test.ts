import { describe, expect, it } from 'vitest'
import { SHARP_BRAIN_PRICES, sharpBrainEnrolment } from '@/config/site.config'
import { qsr, qsrMeta, QSR_CLASS_DATES_ISO } from './qsrPage'

const all = JSON.stringify([qsr, qsrMeta])

describe('/programs/quantum-speed-reading wording', () => {
  it('has the one offer: ₹9,999, the same as the checkout config', () => {
    expect(qsr.offer.price).toBe('₹9,999')
    expect(SHARP_BRAIN_PRICES.liveInr).toBe(9999)
    expect(sharpBrainEnrolment.regularInr).toBe(9999)
    expect(sharpBrainEnrolment.fixedStarts).toEqual(['2027-01-09'])
    expect(QSR_CLASS_DATES_ISO[0]).toBe('2027-01-09')
    expect(QSR_CLASS_DATES_ISO).toHaveLength(7)
    expect(qsr.ui.join).toBe('₹9,999 में जुड़ें')
  })

  it('shows no other price, no upgrade, and never the old name', () => {
    for (const bad of ['499', '2,999', '2999', '4,999', '4999', '8,999', '8999', '6,000', 'upgrade', 'अपग्रेड', 'Sharp Brain', 'sharp brain', 'Self-paced', 'सेल्फ']) {
      expect(all, bad).not.toContain(bad)
    }
    expect(all.match(/₹\d[\d,]*\d/g)?.every((p) => p === '₹9,999')).toBe(true)
  })

  it('never says free, and invents no statistic or result', () => {
    for (const bad of ['free', 'Free', 'मुफ़्त', 'निःशुल्क', 'x faster', 'गुना', '%']) expect(all, bad).not.toContain(bad)
  })

  it('only ever says गारंटी to deny it', () => {
    for (const m of all.matchAll(/गारंटी/g)) expect(all.slice(m.index, m.index + 12)).toMatch(/गारंटी नहीं/)
  })

  it('has the 7 classes on the Saturday–Sunday dates, 11 AM', () => {
    expect(qsr.classes.items.map((c) => c.date)).toEqual(['9 जनवरी', '10 जनवरी', '16 जनवरी', '17 जनवरी', '23 जनवरी', '24 जनवरी', '30 जनवरी'])
    for (const iso of QSR_CLASS_DATES_ISO) expect([0, 6]).toContain(new Date(`${iso}T00:00:00+05:30`).getDay())
    expect(qsr.hero.batch).toContain('सुबह 11 बजे')
  })

  it('uses the owner’s videos: Harry Potter in the hero, the see-for-yourself set, the EEG demo (not a medical test) and the podcast', () => {
    expect(qsr.hero.video.id).toBe('FLWCuByEXL4')
    expect(qsr.watch.wide).toMatchObject({ id: 'AHaffaoTuWM', short: false })
    expect(qsr.watch.items.map((v) => v.id)).toEqual(['WCt_kzlmdj8', 'FyOm01mfBf0', '1pvc5yHgJGU', 'R2icA1-gbTY', 'RX7t26jYNUg'])
    expect(qsr.watch.items.every((v) => v.short)).toBe(true)
    expect(qsr.eeg.id).toBe('noVPcufo8q0')
    expect(qsr.eeg.note).toBe('यह demo है, medical test नहीं।')
    expect(qsr.podcast.id).toBe('tOh0g5B0zqc')
    expect(qsr.watch.note).toBe('हर व्यक्ति का नतीजा उम्र, किताब और अभ्यास पर निर्भर है।')
  })

  it('hero words and Flip Reading claims stay honest', () => {
    expect(qsr.hero.h1).toBe('पन्ने पलटिए। पढ़िए। और अपने शब्दों में सुनाइए।')
    expect(qsr.hero.line).toBe('लक्ष्य: 2 घंटे में एक किताब | Flip Reading · 8 साल से हर उम्र')
    for (const bad of ['साबित', 'proven', 'research', 'विज्ञान', 'science']) expect(all, bad).not.toContain(bad)
    expect(qsr.trainer.points).toEqual(['PhD', '15 साल प्रोफ़ेसर', '500+ workshops'])
  })

  it('guarantee: first 2 live classes, WhatsApp before the 3rd class, full refund', () => {
    expect(qsr.guarantee.text).toContain('पहली 2 Live classes')
    expect(qsr.guarantee.text).toContain('तीसरी class से पहले')
    expect(qsr.guarantee.text).toContain('पूरे पैसे वापस')
  })
})
