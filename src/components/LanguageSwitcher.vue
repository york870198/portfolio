<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { resolveLocale, switchLocaleTarget } from '@/i18n/locale'

const { t } = useI18n({ useScope: 'global' })
const route = useRoute()
const router = useRouter()

function changeLanguage(event: Event) {
  const language = resolveLocale((event.target as HTMLSelectElement).value)
  void router.push(switchLocaleTarget(route, language))
}
</script>

<template>
  <select
    id="nav-language-select"
    class="language-select"
    :aria-label="t('common.language.label')"
    :value="resolveLocale(route.query.lang)"
    @change="changeLanguage"
  >
    <option value="zh-TW" lang="zh-TW">繁體中文</option>
    <option value="en" lang="en">English</option>
  </select>
</template>

<style scoped>
.language-select {
  min-height: 44px;
  padding: 0.45rem 0.7rem;
  border: 0;
  border-radius: var(--radius-control);
  color: var(--text-primary);
  background: var(--bg-surface);
  font: 500 var(--text-small) var(--font-sans);
  cursor: pointer;
  transition: background-color var(--transition-fast);
}

.language-select:hover {
  background: var(--bg-surface-strong);
}
</style>
