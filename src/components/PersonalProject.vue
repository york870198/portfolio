<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{
  project?: 'mountainDog' | 'scratchTicketBoard'
  compact?: boolean
  headingLevel?: 2 | 3
}>(), { project: 'mountainDog', compact: false, headingLevel: 3 })

const { t } = useI18n({ useScope: 'global' })
const contentKey = computed(() => `projects.${props.project}`)
const details = computed(() => props.project === 'mountainDog'
  ? ['approach', 'stack', 'outcome']
  : props.compact ? ['stack', 'outcome'] : ['features', 'stack', 'outcome'])

const projectLinks = {
  mountainDog: [
    { label: 'link', href: 'https://indie-dev-fayang.com/mountaindog/', text: 'indie-dev-fayang.com/mountaindog' }
  ],
  scratchTicketBoard: [
    { label: 'npm', href: 'https://www.npmjs.com/package/scratch-ticket-board', text: 'npmjs.com/package/scratch-ticket-board' },
    { label: 'github', href: 'https://github.com/york870198/scratch-ticket-board', text: 'github.com/york870198/scratch-ticket-board' }
  ]
}
</script>

<template>
  <article
    :id="props.project === 'mountainDog' ? 'mountain-dog' : 'scratch-ticket-board'"
    :class="['personal-project', 'resume-block', { 'is-compact': props.compact }]"
  >
    <div class="project-meta-col">
      <component :is="`h${props.headingLevel}`" class="project-title">
        {{ t(`${contentKey}.title`) }}
      </component>
      <p class="project-badge tnum">{{ t(`${contentKey}.badge`) }}</p>
      <p v-if="props.project === 'mountainDog'" class="project-period tnum">
        {{ t('projects.mountainDog.period') }}
      </p>
    </div>

    <div class="project-body-col">
      <p class="project-summary">{{ t(`${contentKey}.summary`) }}</p>

      <ul class="project-details">
        <li v-for="item in details" :key="item">
          <strong>{{ t(`${contentKey}.labels.${item}`) }}</strong>
          {{ t(`${contentKey}.${item}`) }}
        </li>
        <!-- Keep full URL text visible so printed PDF readers can access every link. -->
        <li v-for="link in projectLinks[props.project]" :key="link.label">
          <strong>{{ t(`${contentKey}.labels.${link.label}`) }}</strong>
          <a :href="link.href" target="_blank" rel="noopener noreferrer" class="project-url">
            {{ link.text }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
          </a>
        </li>
      </ul>

      <p v-if="props.project === 'mountainDog' && !props.compact" class="project-guide">
        {{ t('projects.mountainDog.livePrompt') }}
        <a
          href="https://indie-dev-fayang.com/mountaindog/"
          target="_blank"
          rel="noopener noreferrer"
          class="project-guide-link"
        >
          {{ t('projects.mountainDog.visitSite') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
        </a>
      </p>
    </div>
  </article>
</template>

<style scoped>
.personal-project {
  display: grid;
  grid-template-columns: minmax(220px, 0.34fr) minmax(0, 0.66fr);
  gap: clamp(1rem, 3.5vw, 3rem);
  padding: clamp(1.25rem, 2.5vw, 2rem);
  background: var(--bg-surface);
  align-items: start;
}

.personal-project.is-compact {
  grid-template-columns: 1fr;
  gap: 0.65rem;
}

.project-meta-col {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.project-title {
  font-size: var(--text-lead);
  font-weight: 700;
}

.project-badge {
  font-size: var(--text-small);
  color: var(--text-muted);
}

.project-period {
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--accent-text);
  margin-top: 0.25rem;
}

.project-body-col {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.project-summary {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-primary);
  max-width: 66ch;
}

.project-details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
}

.project-details li {
  font-size: var(--text-body);
  line-height: 1.6;
  color: var(--text-secondary);
}

.project-details strong {
  color: var(--text-primary);
  font-weight: 600;
}

.project-url {
  color: var(--text-primary);
  text-decoration: underline;
  margin-left: 0.2rem;
}

.project-url:hover {
  color: var(--accent-text);
}

.project-guide {
  font-size: var(--text-body);
  color: var(--text-secondary);
}

.project-guide-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-left: 0.35rem;
  color: var(--accent-text);
  font-weight: 600;
  text-decoration: underline;
}

@media (max-width: 820px) {
  .personal-project {
    grid-template-columns: 1fr;
  }
}

@media print {
  .personal-project {
    display: block !important;
    padding: 0.9rem !important;
    border: 1px solid var(--border-print) !important; /* taste-skill-ignore */
    background: #ffffff !important;
  }
}
</style>
