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
    for (const bad of ['free', 'Free', 'मुफ़्त', 'निःशुल्क', 'गारंटी', 'x faster', 'गुना', '%']) expect(all, bad).not.toContain(bad)
  })

  it('has the 7 classes on the Saturday–Sunday dates, 11 AM', () => {
    expect(qsr.classes.items.map((c) => c.date)).toEqual(['9 जनवरी', '10 जनवरी', '16 जनवरी', '17 जनवरी', '23 जनवरी', '24 जनवरी', '30 जनवरी'])
    for (const iso of QSR_CLASS_DATES_ISO) expect([0, 6]).toContain(new Date(`${iso}T00:00:00+05:30`).getDay())
    expect(qsr.hero.batch).toContain('सुबह 11 बजे')
  })

  it('uses the owner’s videos: 3 + 4 student videos, the EEG demo (not a medical test) and the podcast', () => {
    expect(qsr.videosFirst.items.map((v) => v.id)).toEqual(['AHaffaoTuWM', 'R2icA1-gbTY', 'RX7t26jYNUg'])
    expect(qsr.videosMore.items.map((v) => v.id)).toEqual(['FLWCuByEXL4', 'WCt_kzlmdj8', 'FyOm01mfBf0', '1pvc5yHgJGU'])
    expect(qsr.eeg.id).toBe('noVPcufo8q0')
    expect(qsr.eeg.note).toBe('यह demo है, medical test नहीं।')
    expect(qsr.podcast.id).toBe('tOh0g5B0zqc')
  })

  it('guarantee: first 2 live classes, WhatsApp before the 3rd class, full refund', () => {
    expect(qsr.guarantee.text).toContain('पहली 2 Live classes')
    expect(qsr.guarantee.text).toContain('तीसरी class से पहले')
    expect(qsr.guarantee.text).toContain('पूरे पैसे वापस')
  })
})
