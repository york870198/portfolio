<script setup lang="ts">
import { useI18n } from 'vue-i18n'

interface SkillItem {
  id: string
  label?: string
  messageKey?: string
  extended?: boolean
}

interface SkillCategory {
  id: string
  nameKey: string
  skills: SkillItem[]
}

// One shared catalog for the homepage skills section and the printable resume.
const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    nameKey: 'skills.categories.frontend.title',
    skills: [
      { id: 'vue', label: 'Vue 3 (Pinia / Vue Router)' },
      { id: 'react', label: 'React 18+ (functional components / Redux)' },
      { id: 'typescript', label: 'TypeScript' },
      { id: 'vite', label: 'Vite / pnpm' },
      { id: 'pwa', label: 'PWA', extended: true },
      { id: 'browserCompatibility', messageKey: 'skills.categories.frontend.browserCompatibility', extended: true }
    ]
  },
  {
    id: 'backend',
    nameKey: 'skills.categories.backend.title',
    skills: [
      { id: 'node', label: 'Node.js / Express' },
      { id: 'rxjs', label: 'RxJS' },
      { id: 'rest', label: 'RESTful API' },
      { id: 'mysql', label: 'MySQL' },
      { id: 'mocking', label: 'API Mocking' },
      { id: 'websocket', messageKey: 'skills.categories.backend.websocket', extended: true }
    ]
  },
  {
    id: 'design',
    nameKey: 'skills.categories.design.title',
    skills: [
      { id: 'figma', messageKey: 'skills.categories.design.figma' },
      { id: 'responsive', messageKey: 'skills.categories.design.responsive' },
      { id: 'ci', label: 'CI/CD (GitHub Actions / GitHub Pages)' },
      { id: 'vitest', label: 'Vitest' }
    ]
  },
  {
    id: 'other',
    nameKey: 'skills.categories.other.title',
    skills: [
      { id: 'capacitor', label: 'Capacitor' },
      { id: 'tauri', label: 'Tauri' },
      { id: 'flutter', label: 'Flutter' },
      { id: 'python', label: 'Python', extended: true }
    ]
  }
]

const props = withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })
const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <div :class="['skills-grid', { 'is-compact': props.compact }]">
    <div v-for="cat in skillCategories" :key="cat.id" class="skill-category-block">
      <h3 class="category-title">{{ t(cat.nameKey) }}</h3>
      <ul class="skills-sublist">
        <li
          v-for="item in cat.skills.filter(skill => !(props.compact && skill.extended))"
          :key="item.id"
          class="skill-li"
        >
          {{ item.messageKey ? t(item.messageKey) : item.label }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.skills-grid.is-compact {
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.skill-category-block {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding: 1.25rem 1.35rem;
  background: var(--bg-surface);
}

.skills-grid.is-compact .skill-category-block {
  padding: 0;
  background: transparent;
}

.category-title {
  font-size: var(--text-lead);
  font-weight: 700;
  color: var(--text-primary);
}

.skills-grid.is-compact .category-title {
  font-size: var(--text-body);
}

.skills-sublist {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  list-style: none;
}

.skill-li {
  font-size: var(--text-body);
  line-height: 1.55;
  color: var(--text-secondary);
}

@media (max-width: 1040px) {
  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .skills-grid.is-compact {
    gap: 2rem;
  }
}

@media (max-width: 600px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}

@media print {
  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 0.65rem !important;
  }

  .skill-category-block {
    gap: 0.45rem !important;
    padding: 0.65rem 0.8rem !important;
    border: 1px solid var(--border-print) !important; /* taste-skill-ignore */
    background: var(--bg-primary) !important;
  }

  .skills-sublist {
    gap: 0.25rem !important;
  }

  .skill-li {
    font-size: var(--text-small) !important;
  }
}
</style>
