<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { isDark, toggleTheme } from '@/theme'
import Icon from './Icon.vue'

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <button
    class="theme-toggle-btn"
    @click="toggleTheme"
    :title="isDark ? t('common.theme.switchToLight') : t('common.theme.switchToDark')"
    :aria-label="isDark ? t('common.theme.switchToLight') : t('common.theme.switchToDark')"
    id="theme-toggle-btn"
  >
    <Icon :name="isDark ? 'sun' : 'moon'" class="theme-icon" />
  </button>
</template>

<style scoped>
.theme-toggle-btn {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-control);
  background: var(--bg-surface);
  color: var(--text-primary);
}

.theme-toggle-btn:hover {
  background: var(--bg-surface-strong);
}

.theme-icon {
  width: 1.15rem;
  height: 1.15rem;
  user-select: none;
  line-height: 1;
}
</style>
