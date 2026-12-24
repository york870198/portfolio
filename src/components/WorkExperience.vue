<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{
  compact?: boolean
  headingLevel?: 2 | 3
}>(), { compact: false, headingLevel: 3 })

const { t } = useI18n({ useScope: 'global' })
const contributions = ['delivery', 'requirements', 'api', 'verification'] as const
</script>

<template>
  <article id="vue3-rebuild" :class="['work-experience', 'resume-block', { 'is-compact': props.compact }]">
    <div class="work-meta">
      <component :is="`h${props.headingLevel}`" class="work-employer">{{ t('experience.employer') }}</component>
      <p class="work-roles">{{ t('experience.roles') }}</p>
      <p class="work-period tnum">{{ t('experience.period') }} · {{ t('experience.promotion') }}</p>
      <p class="work-outcome">{{ t('experience.outcome') }}</p>
    </div>

    <div class="work-detail">
      <component :is="`h${props.headingLevel}`" class="work-project-title">{{ t('experience.projectTitle') }}</component>
      <p class="work-summary">{{ t('experience.projectSummary') }}</p>
      <ul class="work-contributions">
        <li v-for="item in contributions" :key="item">
          <strong>{{ t(`experience.labels.${item}`) }}</strong>
          {{ t(`${props.compact ? 'resume.project' : 'experience'}.${item}`) }}
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.work-experience {
  display: grid;
  grid-template-columns: minmax(220px, 0.36fr) minmax(0, 0.64fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: start;
}

.work-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.5rem;
  background: var(--bg-surface);
}

.work-employer {
  font-size: var(--text-lead);
  font-weight: 700;
}

.work-experience.is-compact .work-employer,
.work-experience.is-compact .work-project-title {
  font-size: var(--text-body);
}

.work-roles {
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--text-primary);
}

.work-period {
  font-size: var(--text-small);
  color: var(--text-secondary);
}

.work-outcome {
  margin-top: 0.5rem;
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--accent-text);
}

.work-detail {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.work-project-title {
  font-size: var(--text-lead);
  font-weight: 700;
}

.work-summary {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-primary);
  max-width: var(--measure-prose);
}

.work-contributions {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  list-style: none;
  margin-top: 0.25rem;
}

.work-contributions li {
  position: relative;
  padding-left: 1.15rem;
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: var(--measure-prose);
}

.work-contributions li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.78em;
  width: 0.5rem;
  height: 2px;
  background: var(--text-muted);
}

.work-contributions strong {
  color: var(--text-primary);
  font-weight: 600;
}

@media (max-width: 820px) {
  .work-experience {
    grid-template-columns: 1fr;
  }
}

@media print {
  .work-experience {
    display: block !important;
  }

  .work-meta {
    padding: 0 0 0.75rem !important;
    background: transparent !important;
    gap: 0.25rem !important;
  }

  .work-detail {
    gap: 0.5rem !important;
  }

  .work-contributions {
    gap: 0.45rem !important;
    padding-left: 1rem !important;
    list-style: disc !important;
  }

  .work-contributions li {
    padding-left: 0 !important;
  }

  .work-contributions li::before {
    display: none !important;
  }
}
</style>
