<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import NavigationLink from '@/components/NavigationLink.vue'

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <section class="not-found-page">
    <div class="container not-found-container">
      <p class="error-code tnum">404</p>
      <h1 class="error-title">{{ t('notFound.title') }}</h1>
      <p class="error-desc">{{ t('notFound.description') }}</p>
      <NavigationLink to="/" id="notfound-btn-home" class="btn-primary">{{ t('common.backHome') }}</NavigationLink>
    </div>
  </section>
</template>

<style scoped>
.not-found-page {
  padding: clamp(4rem, 10vw, 7rem) 0;
}

.not-found-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.25rem;
  max-width: 680px;
}

.error-code {
  font-size: var(--text-display);
  font-weight: 700;
  line-height: 1;
  color: var(--accent-text);
  letter-spacing: -0.03em;
}

.error-title {
  font-size: var(--text-heading);
}

.error-desc {
  font-size: var(--text-body);
  color: var(--text-secondary);
  max-width: 52ch;
}
</style>
