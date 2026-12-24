import { ref } from 'vue'

export type SiteTheme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

export const isDark = ref(typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark')

function hasSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'dark' || saved === 'light'
  } catch {
    return false
  }
}

function applyTheme(theme: SiteTheme) {
  isDark.value = theme === 'dark'
  document.documentElement.setAttribute('data-theme', theme)
}

export function toggleTheme() {
  const theme: SiteTheme = isDark.value ? 'light' : 'dark'
  applyTheme(theme)
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export function subscribeSystemTheme() {
  isDark.value = document.documentElement.dataset.theme === 'dark'
  const query = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = (event: MediaQueryListEvent) => {
    if (hasSavedTheme()) return
    applyTheme(event.matches ? 'dark' : 'light')
  }
  query.addEventListener?.('change', onChange)
  return () => {
    query.removeEventListener?.('change', onChange)
  }
}
