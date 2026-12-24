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

interface ProjectLink {
  label: string
  href: string
  text: string
  actionKey?: string
}

const projectLinks: Record<'mountainDog' | 'scratchTicketBoard', ProjectLink[]> = {
  mountainDog: [
    {
      label: 'googlePlay',
      href: 'https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame',
      text: 'play.google.com/store/apps/details?id=com.fayang.mountaindoggame',
      actionKey: 'visitGooglePlay'
    },
    {
      label: 'developerSite',
      href: 'https://indie-dev-fayang.com/mountaindog/',
      text: 'indie-dev-fayang.com/mountaindog',
      actionKey: 'visitDeveloperSite'
    }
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
        <!-- Keep full URL text visible in compact/print mode so printed PDF readers can access every link. -->
        <li v-for="link in projectLinks[props.project]" :key="link.label" class="project-link-item">
          <strong>{{ t(`${contentKey}.labels.${link.label}`) }}</strong>
          <a :href="link.href" target="_blank" rel="noopener noreferrer" class="project-url">
            {{ !props.compact && link.actionKey ? t(`${contentKey}.${link.actionKey}`) : link.text }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
          </a>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
.personal-project {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(1.25rem, 2.5vw, 2rem);
  background: var(--bg-surface);
}

.personal-project.is-compact {
  gap: 0.65rem;
}

.project-meta-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.project-title {
  font-size: var(--text-lead);
  font-weight: 700;
}

.personal-project.is-compact .project-title {
  font-size: var(--text-body);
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
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.project-summary {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-primary);
  max-width: var(--measure-prose);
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
  max-width: var(--measure-prose);
}

.project-details strong {
  color: var(--text-primary);
  font-weight: 600;
}

.project-link-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 0.25rem;
  min-height: 44px;
}

.personal-project.is-compact .project-link-item {
  max-width: none;
}

.project-url {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  color: var(--text-primary);
  text-decoration: underline;
}

.project-url:hover {
  color: var(--accent-text);
}

@media print {
  .personal-project {
    display: block !important;
    padding: 0.75rem 0.9rem !important;
    border: 1px solid var(--border-print) !important; /* taste-skill-ignore */
    background: var(--bg-primary) !important;
  }

  .project-body-col {
    gap: 0.45rem !important;
  }

  .project-details {
    gap: 0.25rem !important;
  }

  .project-link-item {
    display: block !important;
    min-height: auto !important;
  }

  .project-url {
    display: inline !important;
    min-height: auto !important;
    margin-left: 0.2rem;
  }
}
</style>
