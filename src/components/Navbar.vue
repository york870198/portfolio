<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, computed, nextTick, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { navRoutes } from '@/router'
import NavigationLink from './NavigationLink.vue'
import ThemeToggle from './ThemeToggle.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import Icon from './Icon.vue'
import { resolveLocale } from '@/i18n/locale'

const route = useRoute()
const router = useRouter()
const isResume = computed(() => route.name === 'resume')
const isMobileMenuOpen = ref(false)
const isGeneratingPdf = ref(false)
const header = ref<HTMLElement>()
const menuToggle = ref<HTMLButtonElement>()
let printFrame: HTMLIFrameElement | undefined
let printTimeout: number | undefined

const desktopQuery = window.matchMedia('(min-width: 60.0625em)')
const narrowQuery = window.matchMedia('(max-width: 37.5em)')
const isNarrow = ref(narrowQuery.matches)

function onNarrow(event: MediaQueryListEvent) { isNarrow.value = event.matches }
function closeMobileMenu() { isMobileMenuOpen.value = false }

async function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (isMobileMenuOpen.value) {
    await nextTick()
    header.value?.querySelector<HTMLAnchorElement>('.mobile-nav-link')?.focus()
  }
}

function onEscape(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
    menuToggle.value?.focus()
  }
}

function onOutside(event: Event) {
  if (!header.value?.contains(event.target as Node)) closeMobileMenu()
}

function onResize() {
  if (desktopQuery.matches) closeMobileMenu()
}

watch(() => route.fullPath, closeMobileMenu)
watch(isMobileMenuOpen, open => { document.documentElement.classList.toggle('menu-open', open) })

onMounted(() => {
  document.addEventListener('pointerdown', onOutside)
  document.addEventListener('focusin', onOutside)
  desktopQuery.addEventListener('change', onResize)
  narrowQuery.addEventListener('change', onNarrow)
})

onUnmounted(() => {
  document.removeEventListener('pointerdown', onOutside)
  document.removeEventListener('focusin', onOutside)
  desktopQuery.removeEventListener('change', onResize)
  narrowQuery.removeEventListener('change', onNarrow)
  document.documentElement.classList.remove('menu-open')
  printFrame?.remove()
  window.clearTimeout(printTimeout)
})

async function handleDownloadResume() {
  closeMobileMenu()
  if (isGeneratingPdf.value) return
  isGeneratingPdf.value = true
  printFrame?.remove()
  const iframe = document.createElement('iframe')
  const resumeTarget = { path: '/resume', query: { lang: resolveLocale(route.query.lang) }, hash: '' }
  printFrame = iframe
  iframe.title = t('common.navbar.printFrameTitle')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.tabIndex = -1
  iframe.style.cssText = 'position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none'
  iframe.src = router.resolve(resumeTarget).href
  const fail = () => {
    if (!iframe.isConnected) return
    window.clearTimeout(printTimeout)
    iframe.remove()
    isGeneratingPdf.value = false
    void router.push({ ...resumeTarget, query: { ...resumeTarget.query, print: 'true' } })
  }
  printTimeout = window.setTimeout(fail, 15000)
  iframe.onload = async () => {
    iframe.onload = null
    try {
      const frameWindow = iframe.contentWindow
      const frameDocument = iframe.contentDocument
      if (!frameWindow || !frameDocument) throw new Error('Resume frame unavailable')
      while (!frameDocument.querySelector('.resume-profile-header')) {
        if (!iframe.isConnected) return
        await new Promise(resolve => window.setTimeout(resolve, 50))
      }
      await frameDocument.fonts?.ready
      if (!iframe.isConnected) return
      window.clearTimeout(printTimeout)
      frameWindow.addEventListener('afterprint', () => iframe.remove(), { once: true })
      frameWindow.focus()
      frameWindow.print()
      isGeneratingPdf.value = false
    } catch { fail() }
  }
  iframe.onerror = fail
  document.body.appendChild(iframe)
}

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <header id="main-navbar" ref="header" class="navbar-header" @keydown="onEscape">
    <div class="navbar-bar">
      <div class="container navbar-container">
        <div class="navbar-left">
          <NavigationLink to="/" class="navbar-brand" id="nav-brand-link" @click="closeMobileMenu">
            <span class="brand-name">Fay Chung</span>
          </NavigationLink>

          <nav class="desktop-nav" :aria-label="t('common.navbar.mainNavigation')">
            <ul class="nav-list">
              <li v-for="item in navRoutes" :key="item.name">
                <NavigationLink
                  :to="{ path: item.path, hash: item.hash }"
                  class="nav-link"
                  :id="`nav-link-${item.name}`"
                  :aria-current="route.path === '/' && route.hash === item.hash ? 'location' : undefined"
                >
                  {{ t(item.titleKey) }}
                </NavigationLink>
              </li>
            </ul>
          </nav>
        </div>

        <div class="navbar-actions">
          <LanguageSwitcher v-if="!isNarrow" />
          <ThemeToggle v-if="!isNarrow" />
          <button
            v-if="!isResume"
            id="nav-download-resume-btn"
            class="btn-primary btn-download-resume"
            @click="handleDownloadResume"
            :disabled="isGeneratingPdf"
            :aria-label="isGeneratingPdf ? undefined : t('common.navbar.downloadResumePdf')"
          >
            {{ isGeneratingPdf ? t('common.navbar.preparing') : t('common.navbar.downloadResume') }}
          </button>
          <button
            ref="menuToggle"
            id="mobile-menu-toggle"
            class="mobile-toggle"
            @click="toggleMobileMenu"
            :aria-label="isMobileMenuOpen ? t('common.navbar.closeMenu') : t('common.navbar.openMenu')"
            :aria-expanded="isMobileMenuOpen"
            aria-controls="mobile-dropdown-menu"
          >
            <Icon :name="isMobileMenuOpen ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="isMobileMenuOpen" class="mobile-scrim" aria-hidden="true" @click="closeMobileMenu"></div>
    <div v-if="isMobileMenuOpen" class="mobile-drawer" id="mobile-dropdown-menu">
      <nav class="mobile-nav" :aria-label="t('common.navbar.mobileNavigation')">
        <ul class="mobile-nav-list">
          <li v-for="item in navRoutes" :key="item.name">
            <NavigationLink
              :to="{ path: item.path, hash: item.hash }"
              class="mobile-nav-link"
              :id="`mobile-nav-link-${item.name}`"
              @click="closeMobileMenu"
            >
              {{ t(item.titleKey) }}
            </NavigationLink>
          </li>
        </ul>
        <NavigationLink
          v-if="!isResume"
          :to="{ path: '/resume', query: { print: 'true' } }"
          class="btn-primary mobile-download-btn"
          id="mobile-download-resume-btn"
          @click="closeMobileMenu"
        >
          {{ t('common.navbar.downloadResume') }}
        </NavigationLink>
        <div v-if="isNarrow" class="mobile-settings">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar-header {
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar-bar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  min-height: var(--navbar-height);
  padding-block: 0.4rem;
  background: var(--bg-navbar);
}

.navbar-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
}

.navbar-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem clamp(1.25rem, 3.5vw, 3.5rem);
  min-width: 0;
}

.navbar-brand {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  flex-shrink: 0;
}

.brand-name {
  font-size: var(--text-lead);
  font-weight: 700;
  letter-spacing: -0.025em;
  color: var(--text-primary);
}

.nav-list {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  gap: 0.25rem;
}

.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem 0.85rem;
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
}

.nav-link:hover,
.nav-link[aria-current="location"] {
  color: var(--text-primary);
}

.nav-link[aria-current="location"] {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

.navbar-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
  max-width: 100%;
}

.btn-download-resume {
  padding: 0.6rem 1.2rem;
}

.mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  height: 44px;
  background: var(--bg-surface);
  color: var(--text-primary);
  border-radius: var(--radius-control);
}

.mobile-toggle :deep(.icon) {
  width: 1.35rem;
  height: 1.35rem;
}

.mobile-toggle:hover {
  background: var(--bg-surface-strong);
}

.mobile-scrim {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: var(--bg-scrim);
}

.mobile-drawer {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 2;
  width: 100%;
  padding: 1rem var(--gutter) 1.5rem;
  background: var(--bg-mobile-menu);
  max-height: calc(100dvh - var(--navbar-height));
  overflow-y: auto;
  overscroll-behavior: contain;
}

.mobile-nav-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-nav-link {
  display: flex;
  align-items: center;
  min-height: 48px;
  padding: 0.65rem 0.75rem;
  font-size: var(--text-body);
  font-weight: 500;
  color: var(--text-primary);
}

.mobile-nav-link:hover {
  background: var(--bg-surface);
}

.mobile-download-btn {
  width: 100%;
  margin-top: 1rem;
}

.mobile-settings {
  display: flex;
  gap: 0.75rem;
  margin-top: 0.85rem;
}

.mobile-settings :deep(.language-select) {
  flex: 1;
  max-width: none;
  font-size: var(--text-body);
}

@media (max-width: 60em) {
  .desktop-nav {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }
}

@media (min-width: 37.5625em) {
  .mobile-download-btn {
    display: none;
  }
}

@media (max-width: 37.5em) {
  .btn-download-resume {
    display: none;
  }
}
</style>
