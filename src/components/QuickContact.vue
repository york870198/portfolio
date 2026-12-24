<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, onUnmounted } from 'vue'

interface Props {
  email?: string
  label?: string
  variant?: 'inline' | 'primary' | 'surface'
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  email: 'york870198@gmail.com',
  variant: 'inline',
  id: 'quick-contact-btn'
})

const copied = ref(false)
let timer: number | null = null

onUnmounted(() => {
  if (timer) window.clearTimeout(timer)
})

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(props.email)
    copied.value = true
    if (timer) clearTimeout(timer)
    timer = window.setTimeout(() => {
      copied.value = false
    }, 2400)
  } catch {
    window.location.href = `mailto:${props.email}`
  }
}

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <div :class="['quick-contact-wrapper', { 'is-inline': props.variant === 'inline' }]">
    <button
      :id="props.id"
      :class="['quick-contact-btn', `variant-${props.variant}`, { 'is-copied': copied }]"
      @click="copyEmail"
      :title="t('common.contact.copyEmail', { email: props.email })"
    >
      <span class="btn-text">{{ props.label ?? props.email }}</span>
    </button>
    <span class="copy-status" role="status" aria-live="polite">{{ copied ? t('common.contact.emailCopied') : '' }}</span>
  </div>
</template>

<style scoped>
.quick-contact-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  position: relative;
  flex-wrap: wrap;
}

.quick-contact-btn {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: inherit;
  font-weight: 500;
  color: var(--text-primary);
  text-align: left;
}

.variant-inline {
  min-height: 44px;
  padding: 11px 0;
  margin-block: -11px;
  font-weight: inherit;
  line-height: inherit;
  text-decoration: underline;
  text-underline-offset: 0.24em;
}

.quick-contact-wrapper.is-inline .copy-status:not(:empty) {
  position: absolute;
  left: 0;
  top: calc(100% + 6px);
  z-index: 10;
}

.variant-inline:hover,
.variant-inline.is-copied {
  color: var(--accent-text);
}

.variant-surface {
  padding: 0.6rem 1.1rem;
  background: var(--bg-surface-strong);
  border-radius: var(--radius-control);
}

.variant-surface:hover {
  background: var(--accent-primary);
  color: var(--accent-ink);
}

.variant-primary {
  padding: 0.65rem 1.25rem;
  background: var(--accent-primary);
  color: var(--accent-ink);
  border-radius: var(--radius-control);
  font-weight: 600;
}

.variant-primary:hover {
  background: var(--accent-primary-hover);
}

.copy-status:not(:empty) {
  padding: 0.25rem 0.6rem;
  background: var(--accent-primary);
  color: var(--accent-ink);
  font-size: var(--text-small);
  font-weight: 600;
  border-radius: var(--radius-control);
  white-space: nowrap;
}
</style>
