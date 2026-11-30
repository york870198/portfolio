<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import QnACard from '@/components/QnACard.vue'
import scratchTicketBoardPreview from '@/assets/scratch-ticket-board.png'

const props = withDefaults(defineProps<{
  project?: 'personalProject' | 'scratchTicketBoard'
  compact?: boolean
  headingLevel?: 2 | 3
  index?: number
}>(), { project: 'personalProject', compact: false, headingLevel: 2 })
const { t } = useI18n({ useScope: 'global' })
const contentKey = computed(() => `when.${props.project}`)
const details = computed(() => props.project === 'personalProject'
  ? ['approach', 'stack', 'outcome']
  : props.compact ? ['stack', 'outcome'] : ['features', 'stack', 'outcome'])
const projectLinks = {
  personalProject: [
    { label: 'link', href: 'https://indie-dev-fayang.com/mountaindog/', text: 'indie-dev-fayang.com/mountaindog' }
  ],
  scratchTicketBoard: [
    { label: 'npm', href: 'https://www.npmjs.com/package/scratch-ticket-board', text: 'npmjs.com/package/scratch-ticket-board' },
    { label: 'github', href: 'https://github.com/york870198/scratch-ticket-board', text: 'github.com/york870198/scratch-ticket-board' }
  ]
}
</script>

<template>
  <QnACard
    :id="props.project === 'personalProject' ? 'mountain-dog' : 'scratch-ticket-board'"
    class="personal-project"
    :heading-level="props.headingLevel"
    :index="props.index"
    :question="t(`${contentKey}.title`)"
    :highlight="t(`${contentKey}.summary`)"
  >
    <p v-if="props.project === 'personalProject'">{{ t('when.personalProject.period') }}</p>
    <figure v-if="props.project === 'scratchTicketBoard' && !props.compact" class="project-preview no-print" data-ui>
      <img :src="scratchTicketBoardPreview" :alt="t('when.scratchTicketBoard.previewAlt')" width="1856" height="1157" loading="lazy" decoding="async">
      <figcaption>
        <span>{{ t('when.scratchTicketBoard.previewCaption') }}</span>
        <a :href="scratchTicketBoardPreview" target="_blank" rel="noopener noreferrer">{{ t('when.scratchTicketBoard.openPreview') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span></a>
      </figcaption>
    </figure>
    <ul>
      <li v-for="item in details" :key="item">
        <strong>{{ t(`${contentKey}.labels.${item}`) }}</strong>
        {{ t(`${contentKey}.${item}`) }}
      </li>
      <!-- The URL is the link text so paper readers of the PDF can still find it. -->
      <li v-for="link in projectLinks[props.project]" :key="link.label">
        <strong>{{ t(`${contentKey}.labels.${link.label}`) }}</strong> <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.text }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span></a>
      </li>
    </ul>
  </QnACard>
</template>

<style scoped>
.project-preview { margin: 0; }
.project-preview img { display: block; width: 100%; height: auto; }
.project-preview figcaption { display: flex; flex-wrap: wrap; align-items: baseline; gap: .25rem 1rem; margin-top: .75rem; font-size: .95rem; color: var(--text-secondary); }
.project-preview a { display: inline-flex; align-items: center; min-height: 44px; color: var(--accent-primary); }

@media print {
  .personal-project { break-inside: avoid; page-break-inside: avoid; }
}
</style>
