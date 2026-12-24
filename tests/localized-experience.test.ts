import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, nextTick, type App as VueApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { createPortfolioRouter } from '../src/router'
import i18n from '../src/i18n'
import en from '../src/i18n/locales/en'
import App from '../src/App.vue'

let app: VueApp | undefined
beforeEach(() => {
  document.body.innerHTML = '<div id="test-app"></div>'
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
  vi.stubGlobal('scrollTo', vi.fn())
  vi.stubGlobal('print', vi.fn())
})
afterEach(() => { app?.unmount(); app = undefined; vi.useRealTimers(); vi.unstubAllGlobals() })

async function mountSite(url: string) {
  const router = createPortfolioRouter(createMemoryHistory('/portfolio/'))
  await router.push(url)
  app = createApp(App).use(i18n).use(router)
  await router.isReady()
  app.mount('#test-app')
  await nextTick()
  return router
}

describe('localized single-page overview and printable resume', () => {
  it('supports vertical tab navigation, wraparound, and stable panel relationships', async () => {
    await mountSite('/?lang=en')
    const tabs = [...document.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
    for (const tab of tabs) {
      expect(document.getElementById(tab.getAttribute('aria-controls')!)).not.toBeNull()
    }
    tabs[0]!.focus()
    for (const [key, index] of [['ArrowUp', 2], ['ArrowDown', 0], ['End', 2], ['Home', 0], ['ArrowDown', 1]] as const) {
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
      await nextTick()
      expect(document.activeElement).toBe(tabs[index])
      expect(tabs.filter(tab => tab.tabIndex === 0)).toEqual([tabs[index]])
      expect(tabs[index]!.getAttribute('aria-selected')).toBe('true')
      const panels = [...document.querySelectorAll<HTMLElement>('[role="tabpanel"]')]
      expect(panels.filter(panel => panel.getAttribute('aria-hidden') !== 'true').map(panel => panel.id))
        .toEqual([tabs[index]!.getAttribute('aria-controls')])
      expect(panels.filter(panel => panel.tabIndex === 0).map(panel => panel.id))
        .toEqual([tabs[index]!.getAttribute('aria-controls')])
    }
  })

  it.each(['zh-TW', 'en'])('prints from the mobile hero in one click in %s', async locale => {
    const router = await mountSite(`/?lang=${locale}`)
    const navigation = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    document.querySelector<HTMLAnchorElement>('.hero-mobile-cta a')!.click()
    await navigation
    await nextTick()
    await nextTick()
    expect(router.currentRoute.value.path).toBe('/resume')
    expect(router.currentRoute.value.query).toEqual({ lang: locale, print: 'true' })
    expect(window.print).toHaveBeenCalledOnce()
  })

  it.each(['zh-TW', 'en'])('renders all core hiring sections and interactive work switcher on %s home page', async locale => {
    await mountSite(`/?lang=${locale}`)
    const main = document.querySelector('main')!
    expect(main.querySelector('#projects')).not.toBeNull()
    expect(main.querySelector('#experience')).not.toBeNull()
    expect(main.querySelector('#skills')).not.toBeNull()
    expect(main.querySelector('#contact')).not.toBeNull()
    expect(main.querySelector('#vue3-rebuild')).not.toBeNull()
    expect(main.querySelector('#scratch-ticket-board')).not.toBeNull()
    expect(main.querySelector('#mountain-dog')).not.toBeNull()
    expect(main.querySelector('a[href*="plurk.com"]')).toBeNull()

    // Default active work stage displays Scratch Ticket Board screenshot
    const previewImg = main.querySelector('.stage-figure img') as HTMLImageElement
    expect(previewImg).not.toBeNull()
    expect(previewImg.alt).toBeTruthy()
    expect(previewImg.getAttribute('fetchpriority')).toBe('high')
    const webpSource = main.querySelector('.stage-figure picture source[type="image/webp"]')
    expect(webpSource?.getAttribute('srcset')).toContain('800w')
    expect(main.querySelector('a[href="https://www.npmjs.com/package/scratch-ticket-board"]')).not.toBeNull()

    // Switching to Mountain Dog shows text-only spec with both Google Play and developer site links
    document.querySelector<HTMLButtonElement>('#work-tab-mountainDog')!.click()
    await nextTick()
    expect(document.querySelector('#work-panel-mountainDog')).not.toBeNull()
    expect(document.querySelector('#work-panel-mountainDog img')).toBeNull()
    expect(document.querySelector('#work-panel-mountainDog a[href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"]')).not.toBeNull()
    expect(document.querySelector('#work-panel-mountainDog a[href="https://indie-dev-fayang.com/mountaindog/"]')).not.toBeNull()
    expect(main.querySelector('#mountain-dog a[href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"]')).not.toBeNull()
    expect(main.querySelector('#mountain-dog a[href="https://indie-dev-fayang.com/mountaindog/"]')).not.toBeNull()
    expect(main.querySelector('#skills a[href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"]')).not.toBeNull()

    // Stage text previews stay concise instead of duplicating full specification bullets shown below
    expect(document.querySelector('#work-panel-mountainDog .stage-spec-list')).toBeNull()
    expect(document.querySelector('#work-panel-vue3Rebuild .stage-spec-list')).toBeNull()
  })

  it.each(['zh-TW', 'en'])('wraps contact icons inside interactive links on %s resume', async locale => {
    await mountSite(`/resume?lang=${locale}`)
    const contactLinks = [...document.querySelectorAll<HTMLAnchorElement>('.profile-contact-grid a.contact-link')]
    expect(contactLinks).toHaveLength(4)
    for (const link of contactLinks) {
      expect(link.querySelector('svg.icon')).not.toBeNull()
    }
    expect(document.querySelector('#nav-download-resume-btn')).toBeNull()
    expect(document.querySelector<HTMLAnchorElement>('.app-footer .footer-link')!.getAttribute('href')).toBe(`/portfolio/?lang=${locale}`)
  })

  it.each(['zh-TW', 'en'])('includes both projects in homepage order and printable tool URLs without the screenshot in the %s resume', async locale => {
    await mountSite(`/resume?lang=${locale}`)
    const projectIds = [...document.querySelectorAll('.personal-project')].map(el => el.id)
    expect(projectIds).toEqual(['scratch-ticket-board', 'mountain-dog'])
    const project = document.querySelector('#scratch-ticket-board')!
    expect(project.querySelector('h3')!.textContent).toContain('Scratch Ticket Board')
    expect(project.querySelector('figure')).toBeNull()
    expect(project.querySelector('a[href="https://github.com/york870198/scratch-ticket-board"]')!.textContent).toContain('github.com/york870198/scratch-ticket-board')
    expect(project.querySelector('a[href="https://www.npmjs.com/package/scratch-ticket-board"]')!.textContent).toContain('npmjs.com/package/scratch-ticket-board')
    const mountainDog = document.querySelector('#mountain-dog')!
    expect(mountainDog.querySelector('h3')).not.toBeNull()
    expect(mountainDog.querySelector('a[href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"]')!.textContent)
      .toContain('play.google.com/store/apps/details?id=com.fayang.mountaindoggame')
    expect(mountainDog.querySelector('a[href="https://indie-dev-fayang.com/mountaindog/"]')!.textContent)
      .toContain('indie-dev-fayang.com/mountaindog')
  })

  it('switches the same page and reactive skill lists through a labelled native language control', async () => {
    const router = await mountSite('/?lang=en&source=cv#skills')
    expect(document.querySelector('main')!.textContent).toContain('Core frontend ecosystem')
    expect(document.querySelector('main')!.textContent).not.toMatch(/[\u3400-\u9fff]/)
    const control = document.querySelector<HTMLSelectElement>('#nav-language-select')!
    expect(control.getAttribute('aria-label')).toBe('Website language')
    expect(control.value).toBe('en')
    const navigation = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    control.value = 'zh-TW'
    control.dispatchEvent(new Event('change', { bubbles: true }))
    await navigation
    await nextTick()
    expect(router.currentRoute.value.fullPath).toBe('/?lang=zh-TW&source=cv#skills')
    expect(document.querySelector('main')!.textContent).toContain('前端核心生態')
    expect(document.querySelector('#nav-link-skills')!.textContent!.trim()).toBe('核心技術')
  })

  it('captures the print language before switching and uses it in the failure fallback', async () => {
    const router = await mountSite('/?lang=en')
    document.querySelector<HTMLButtonElement>('#nav-download-resume-btn')!.click()
    const frame = document.querySelector('iframe')!
    expect(frame.getAttribute('src')).toBe('/portfolio/resume?lang=en')
    expect(frame.title).toBe('Full resume print preview')
    expect(frame.getAttribute('src')).not.toMatch(/print|auto/)
    await router.push('/?lang=zh-TW')
    const navigation = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    frame.dispatchEvent(new Event('error'))
    await navigation
    expect(router.currentRoute.value.fullPath).toBe('/resume?lang=en&print=true')
    expect(document.querySelector('iframe')).toBeNull()
  })

  it.each(['/', '/resume', '/missing'])('renders %s entirely in English and updates it back to Chinese', async path => {
    const router = await mountSite(`${path}?lang=en`)
    const visibleChunks = [...document.querySelectorAll('main *')]
      .map(el => [...el.childNodes].filter(n => n.nodeType === Node.TEXT_NODE).map(n => n.textContent).join(' '))
      .join(' ')
    expect(visibleChunks).not.toMatch(/[\u3400-\u9fff]/)
    expect(visibleChunks).not.toMatch(/\b(?:common|hero|projects|experience|skills|contact|resume|notFound)\.[a-z]/)
    expect(document.querySelector('.app-footer')!.textContent).toMatch(/© \d{4} Fay Chung\. Built with Vue 3 and TypeScript\./)
    await router.push(`${path}?lang=zh-TW`)
    await nextTick()
    expect(document.querySelector('main')!.textContent).toMatch(/[\u3400-\u9fff]/)
    expect(document.querySelector('.app-footer')!.textContent).toMatch(/© \d{4} Fay Chung。以 Vue 3 與 TypeScript 打造。/)
  })

  it.each(['print', 'auto'])('prints the English resume once on direct %s entry after rendering', async flag => {
    const printed: string[] = []
    vi.stubGlobal('print', () => { printed.push(document.querySelector('main')!.textContent!) })
    const router = await mountSite(`/resume?lang=en&${flag}=true`)
    await nextTick()
    expect(printed).toHaveLength(1)
    expect(printed[0]).toContain('Senior Frontend Engineer')
    expect(printed[0]!.match(/Taipei, Taiwan/g)).toHaveLength(1)
    expect(printed[0]).not.toMatch(/[\u3400-\u9fff]/)
    const replaced = new Promise<void>(resolve => { const stop = router.afterEach(() => { stop(); resolve() }) })
    window.dispatchEvent(new Event('afterprint'))
    await replaced
    expect(router.currentRoute.value.fullPath).toBe('/resume?lang=en')
    await router.push(`/resume?lang=zh-TW&${flag}=true`)
    await nextTick()
    expect(printed).toHaveLength(1)
  })

  it('prints a ready iframe once and removes it after printing', async () => {
    await mountSite('/?lang=en')
    document.querySelector<HTMLButtonElement>('#nav-download-resume-btn')!.click()
    const frame = document.querySelector('iframe')!
    const frameDocument = document.implementation.createHTMLDocument()
    frameDocument.body.innerHTML = '<header class="resume-profile-header">English resume</header>'
    Object.defineProperty(frameDocument, 'fonts', { value: { ready: Promise.resolve() } })
    Object.defineProperty(frame, 'contentDocument', { value: frameDocument })
    const print = vi.fn()
    frame.contentWindow!.print = print
    frame.contentWindow!.focus = vi.fn()
    frame.dispatchEvent(new Event('load'))
    await nextTick()
    await Promise.resolve()
    expect(print).toHaveBeenCalledOnce()
    frame.dispatchEvent(new Event('load'))
    expect(print).toHaveBeenCalledOnce()
    frame.contentWindow!.dispatchEvent(new Event('afterprint'))
    expect(document.querySelector('iframe')).toBeNull()
  })

  it('cancels pending print fallback when the site unmounts', async () => {
    const router = await mountSite('/?lang=en')
    vi.useFakeTimers()
    document.querySelector<HTMLButtonElement>('#nav-download-resume-btn')!.click()
    app!.unmount()
    app = undefined
    const routeAfterUnmount = router.currentRoute.value.fullPath
    await vi.advanceTimersByTimeAsync(15000)
    expect(router.currentRoute.value.fullPath).toBe(routeAfterUnmount)
    expect(document.querySelector('iframe')).toBeNull()
  })

  it('uses the captured English language when the iframe never becomes ready', async () => {
    const router = await mountSite('/?lang=en')
    vi.useFakeTimers()
    document.querySelector<HTMLButtonElement>('#nav-download-resume-btn')!.click()
    await router.push('/?lang=zh-TW')
    await vi.advanceTimersByTimeAsync(15000)
    await nextTick()
    expect(router.currentRoute.value.fullPath).toBe('/resume?lang=en&print=true')
    expect(document.querySelector('iframe')).toBeNull()
    expect(window.print).toHaveBeenCalledOnce()
    expect(document.querySelector('h1')!.textContent).toBe('Fay Chung')
  })

  it('localizes copy feedback and mobile menu actions while retaining external URLs', async () => {
    const router = await mountSite('/?lang=en')
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: vi.fn().mockResolvedValue(undefined) } })
    document.querySelector<HTMLButtonElement>('#quick-contact-btn')!.click()
    await Promise.resolve()
    await nextTick()
    const statuses = [...document.querySelectorAll('[role="status"]')].map(el => el.textContent)
    expect(statuses).toContain('Email address copied')
    expect(document.querySelector('a[href="https://www.linkedin.com/in/fay-chung-682698224/"]')!.textContent).toContain(en.contact.links.linkedin)
    document.querySelector<HTMLButtonElement>('#mobile-menu-toggle')!.click()
    await nextTick()
    const mobileDownload = document.querySelector<HTMLAnchorElement>('#mobile-download-resume-btn')!
    expect(mobileDownload.tagName).toBe('A')
    expect(mobileDownload.textContent!.trim()).toBe('Download Resume PDF')
    expect(mobileDownload.getAttribute('href')).toBe('/portfolio/resume?print=true&lang=en')
    expect(document.documentElement.classList.contains('menu-open')).toBe(true)
    await router.push('/?lang=zh-TW')
    await nextTick()
    expect(document.querySelector('#mobile-dropdown-menu')).toBeNull()
    expect(document.documentElement.classList.contains('menu-open')).toBe(false)
    expect(document.querySelector('main')!.textContent).toContain('台灣 台北')
  })
  it('follows live OS theme changes even on narrow screens while the mobile drawer is closed, until manually overridden', async () => {
    localStorage.removeItem('portfolio-theme')
    document.documentElement.dataset.theme = 'light'
    let onDarkChange: ((event: MediaQueryListEvent) => void) | undefined
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(max-width: 37.5em)',
      media: query,
      addEventListener: (_type: string, cb: (event: MediaQueryListEvent) => void) => {
        if (query === '(prefers-color-scheme: dark)') onDarkChange = cb
      },
      removeEventListener: vi.fn()
    }))

    await mountSite('/?lang=en')
    // On narrow screens with the drawer closed, ThemeToggle is not mounted yet.
    expect(document.querySelector('#theme-toggle-btn')).toBeNull()
    expect(onDarkChange).toBeDefined()
    onDarkChange!({ matches: true } as MediaQueryListEvent)
    await nextTick()
    expect(document.documentElement.dataset.theme).toBe('dark')

    // Opening the mobile drawer reflects the live dark state and lets the user override it.
    document.querySelector<HTMLButtonElement>('#mobile-menu-toggle')!.click()
    await nextTick()
    expect(document.querySelector('#theme-toggle-btn')!.getAttribute('aria-label')).toBe('Switch to light theme')

    document.querySelector<HTMLButtonElement>('#theme-toggle-btn')!.click()
    await nextTick()
    expect(document.documentElement.dataset.theme).toBe('light')
    onDarkChange!({ matches: true } as MediaQueryListEvent)
    await nextTick()
    expect(document.documentElement.dataset.theme).toBe('light')
    localStorage.removeItem('portfolio-theme')
  })
})

describe('skill lists', () => {
  const skillsOn = () => [...document.querySelectorAll('.skill-category-block')].map(block => ({
    title: block.querySelector('h3')!.textContent!.trim(),
    skills: [...block.querySelectorAll('li')].map(li => li.textContent!.trim())
  }))

  it('lists every skill on the home page', async () => {
    await mountSite('/?lang=en')
    expect(skillsOn()).toEqual([
      { title: 'Core frontend ecosystem', skills: ['Vue 3 (Pinia / Vue Router)', 'React 18+ (functional components / Redux)', 'TypeScript', 'Vite / pnpm', 'PWA', 'Handling browser differences'] },
      { title: 'Backend and data', skills: ['Node.js / Express', 'RxJS', 'RESTful API', 'MySQL', 'API Mocking', 'WebSocket real-time communication'] },
      { title: 'UI/UX and QA', skills: ['Figma collaboration', 'Responsive layouts (RWD)', 'CI/CD (GitHub Actions / GitHub Pages)', 'Vitest'] },
      { title: 'Cross-platform & other', skills: ['Capacitor', 'Tauri', 'Flutter', 'Python'] }
    ])
  })

  it('keeps the resume to its shorter skill list', async () => {
    await mountSite('/resume?lang=en')
    expect(skillsOn()).toEqual([
      { title: 'Core frontend ecosystem', skills: ['Vue 3 (Pinia / Vue Router)', 'React 18+ (functional components / Redux)', 'TypeScript', 'Vite / pnpm'] },
      { title: 'Backend and data', skills: ['Node.js / Express', 'RxJS', 'RESTful API', 'MySQL', 'API Mocking'] },
      { title: 'UI/UX and QA', skills: ['Figma collaboration', 'Responsive layouts (RWD)', 'CI/CD (GitHub Actions / GitHub Pages)', 'Vitest'] },
      { title: 'Cross-platform & other', skills: ['Capacitor', 'Tauri', 'Flutter'] }
    ])
  })
})

describe('resume download button', () => {
  it('names itself by its visible text while the resume is being prepared', async () => {
    await mountSite('/?lang=en')
    const button = document.querySelector<HTMLButtonElement>('#nav-download-resume-btn')!
    button.click()
    await nextTick()
    expect(button.textContent!.trim()).toBe('Preparing…')
    const name = button.getAttribute('aria-label') ?? button.textContent!.trim()
    expect(name).toContain('Preparing…')
  })
})
