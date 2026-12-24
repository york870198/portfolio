<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import NavigationLink from '@/components/NavigationLink.vue'
import { subscribeSystemTheme } from '@/theme'

const route = useRoute()
const isResume = computed(() => route.name === 'resume')

let unsubscribeTheme: (() => void) | undefined
onMounted(() => {
  unsubscribeTheme = subscribeSystemTheme()
})
onUnmounted(() => {
  unsubscribeTheme?.()
})
watch(() => route.path, async () => {
  await nextTick()
  const heading = document.querySelector<HTMLElement>('main h1')
  heading?.setAttribute('tabindex', '-1')
  heading?.focus({ preventScroll: true })
}, { flush: 'post' })

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <div class="app-layout">
    <a class="skip-link" href="#main-content">{{ t('common.skipToContent') }}</a>
    <Navbar />

    <main id="main-content" class="main-content" tabindex="-1">
      <router-view />
    </main>

    <footer class="app-footer">
      <div class="container footer-container">
        <p class="footer-text">
          {{ t('common.footer', { year: new Date().getFullYear() }) }}
        </p>
        <NavigationLink :to="isResume ? '/' : '/resume'" class="footer-link">
          {{ isResume ? t('common.backHome') : t('hero.viewResume') }}
        </NavigationLink>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.app-footer {
  margin-top: auto;
  padding: 2rem 0;
  background: var(--bg-surface);
}

.footer-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem 1.5rem;
}

.footer-text {
  color: var(--text-secondary);
  font-size: var(--text-small);
}

.footer-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: underline;
}

.footer-link:hover {
  color: var(--accent-text);
}
</style>
