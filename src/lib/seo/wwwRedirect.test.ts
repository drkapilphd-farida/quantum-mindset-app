import { describe, expect, it } from 'vitest'
import { apexToWwwTarget } from './wwwRedirect'

describe('apexToWwwTarget', () => {
  it('sends the bare domain to www, keeping path and query', () => {
    expect(apexToWwwTarget('mindurmind.org.in', '/programs/quantum-speed-reading', '?utm_source=x')).toBe('https://www.mindurmind.org.in/programs/quantum-speed-reading?utm_source=x')
    expect(apexToWwwTarget('MindUrMind.org.in', '/', '')).toBe('https://www.mindurmind.org.in/')
  })
  it('leaves www, the app subdomains, previews and localhost alone', () => {
    for (const host of ['www.mindurmind.org.in', 'app.mindurmind.org.in', 'habit.mindurmind.org.in', 'c4test---web-cdasaxdsyq-as.a.run.app', 'localhost:3106', null]) {
      expect(apexToWwwTarget(host, '/', '')).toBeNull()
    }
  })
  it('never redirects /api (webhooks)', () => {
    expect(apexToWwwTarget('mindurmind.org.in', '/api/razorpay/masterclass-webhook', '')).toBeNull()
  })
})
