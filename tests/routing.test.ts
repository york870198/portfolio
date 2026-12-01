import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, h } from 'vue'
import { useI18n } from 'vue-i18n'
import { createMemoryHistory } from 'vue-router'
import { createPortfolioRouter } from '../src/router'
import i18n from '../src/i18n'
import { switchLocaleTarget } from '../src/i18n/locale'

beforeEach(() => {
  document.head.innerHTML = '<meta name="description" content="original">'
  vi.stubGlobal('scrollTo', vi.fn())
})

describe('language routing, legacy redirects, and metadata', () => {
  it('redirects legacy 5W1H and about routes to single-page anchors while preserving language and query', async () => {
    const router = createPortfolioRouter(createMemoryHistory('/portfolio/'))
    await router.push('/about/?lang=en&source=cv#intro')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=en&source=cv#intro')
    expect(i18n.global.locale.value).toBe('en')
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Fay Chung | Senior Frontend Engineer')
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain('Senior Frontend Engineer')

    await router.push('/when?lang=en')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=en#experience')
    await router.push('/what?lang=zh-TW')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=zh-TW#skills')
    await router.push('/where?lang=en')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=en#contact')
    await router.push('/why?lang=en')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=en#experience')
    await router.push('/how?lang=en')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=en#experience')
    await router.push('/who?lang=zh-TW')
    expect(router.currentRoute.value.fullPath).toBe('/?lang=zh-TW')
  })

  it('updates localized metadata on query switches and back/forward without dropping the literal title separator', async () => {
    const router = createPortfolioRouter(createMemoryHistory())
    await router.push('/resume?lang=en&print=true')
    expect(document.title).toBe('Full resume | Fay Chung')
    await router.push(switchLocaleTarget(router.currentRoute.value, 'zh-TW'))
    expect(router.currentRoute.value.fullPath).toBe('/resume?lang=zh-TW&print=true')
    expect(document.title).toBe('完整履歷 | Fay Chung')
    const back = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    router.back()
    await back
    expect(i18n.global.locale.value).toBe('en')
    expect(document.title).toBe('Full resume | Fay Chung')
    const forward = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    router.forward()
    await forward
    expect(i18n.global.locale.value).toBe('zh-TW')
    expect(document.documentElement.lang).toBe('zh-TW')
  })

  it('renders unknown routes and invalid language in the Chinese browser language while preserving other parameters', async () => {
    vi.spyOn(navigator, 'language', 'get').mockReturnValue('zh-TW')
    const router = createPortfolioRouter(createMemoryHistory())
    await router.push('/unknown?lang=en')
    expect(document.title).toBe('404 Page not found | Fay Chung')
    await router.push('/who/?lang=en&lang=zh-TW&source=cv#projects')
    expect(router.currentRoute.value.fullPath).toBe('/?source=cv#projects')
    expect(document.documentElement.lang).toBe('zh-TW')
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toContain('資深前端工程師')
    vi.restoreAllMocks()
  })

  it('keeps scroll on same-page query changes and scrolls on anchor or page navigation', async () => {
    const router = createPortfolioRouter(createMemoryHistory())
    await router.push('/?lang=zh-TW#projects')
    const from = router.currentRoute.value
    await router.push('/?lang=en#projects')
    const to = router.currentRoute.value
    const behavior = router.options.scrollBehavior!
    expect(behavior(to, from, null)).toBe(false)
    expect(behavior(to, from, { left: 0, top: 420 })).toEqual({ left: 0, top: 420 })
    await router.push('/resume')
    expect(behavior(router.currentRoute.value, from, null)).toEqual({ top: 0, behavior: 'instant' })
    await router.push('/#scratch-ticket-board')
    expect(behavior(router.currentRoute.value, from, null)).toEqual({ el: '#scratch-ticket-board', top: 96, behavior: 'instant' })
  })

  it('leaves metadata untouched when navigation is cancelled', async () => {
    const router = createPortfolioRouter(createMemoryHistory())
    await router.push('/?lang=en')
    router.beforeEach(() => false)
    await router.push('/resume?lang=zh-TW')
    expect(i18n.global.locale.value).toBe('en')
    expect(document.title).toBe('Fay Chung | Senior Frontend Engineer')
  })

  it('has the URL-selected language ready before the first application render', async () => {
    const router = createPortfolioRouter(createMemoryHistory())
    await router.push('/?lang=en')
    const host = document.createElement('div')
    document.body.append(host)
    const app = createApp(defineComponent({
      setup() { const { t } = useI18n(); return () => h('p', t('experience.heading')) }
    }))
    app.use(i18n).use(router)
    await router.isReady()
    app.mount(host)
    expect(host.textContent).toBe('Experience')
    app.unmount()
    host.remove()
  })
})
