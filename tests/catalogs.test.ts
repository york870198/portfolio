import { describe, expect, it } from 'vitest'
import i18n from '../src/i18n'
import zhTW from '../src/i18n/locales/zh-TW'
import en from '../src/i18n/locales/en'

function messageKeys(group: object, prefix = ''): string[] {
  return Object.entries(group).flatMap(([name, value]) => {
    const key = prefix ? `${prefix}.${name}` : name
    return typeof value === 'string' ? [key] : messageKeys(value, key)
  })
}

describe('approved bilingual content', () => {
  it('preserves employment dates when month names are localized', () => {
    expect(zhTW.experience.period).toBe('2021 年 12 月–2026 年 5 月')
    expect(en.experience.period).toBe('Dec 2021–May 2026')
  })

  it.each(['zh-TW', 'en'] as const)('compiles every %s message without exposing message syntax', locale => {
    i18n.global.locale.value = locale
    for (const key of messageKeys(zhTW)) {
      const text = i18n.global.t(key, { email: 'fay@example.com', year: 2026 })
      expect(text).not.toBe(key)
      expect(text).not.toMatch(/[{}]/)
    }
  })

  // Mountain Dog has completed closed testing and is live on Google Play.
  it('describes Mountain Dog as live on Google Play rather than in closed testing', () => {
    expect(zhTW.projects.mountainDog.period).toContain('Google Play 正式上架')
    expect(en.projects.mountainDog.period).toContain('Live on Google Play')
    expect(JSON.stringify(zhTW)).not.toContain('封閉測試')
    expect(JSON.stringify(en)).not.toMatch(/closed test/i)
  })

  it('retains approved English wording and omits retired 5W1H / Plurk / UX course keys', () => {
    expect(en.hero.summary).toContain('design systems')
    expect(en.contact.links.linkedin).toBe('Professional experience and connections.')
    expect(en.contact.links).not.toHaveProperty('plurk')
    expect(zhTW.contact.links).not.toHaveProperty('plurk')
    expect(en.skills).not.toHaveProperty('beyond')
    expect(zhTW.skills).not.toHaveProperty('beyond')
    expect(JSON.stringify(en)).not.toContain('Google UX Design Certificate')
    expect(JSON.stringify(zhTW)).not.toContain('Google UX Design Certificate')
    expect(en).not.toHaveProperty('who')
    expect(en).not.toHaveProperty('why')
  })
})
