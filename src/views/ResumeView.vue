<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import WorkExperience from '@/components/WorkExperience.vue'
import PersonalProject from '@/components/PersonalProject.vue'
import NavigationLink from '@/components/NavigationLink.vue'
import Icon from '@/components/Icon.vue'
import SkillGrid from '@/components/SkillGrid.vue'

const route = useRoute()

const printResume = () => {
  window.print()
}

let isMounted = false
onUnmounted(() => { isMounted = false })
onMounted(async () => {
  isMounted = true
  if (route.query.print === 'true' || route.query.auto === 'true') {
    await nextTick()
    await document.fonts?.ready
    if (isMounted) window.print()
  }
})

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <div class="resume-page">
    <div class="container resume-container">
      <div class="resume-toolbar no-print">
        <NavigationLink to="/" class="toolbar-link" id="resume-back-btn">
          <Icon name="arrow-left" /> {{ t('common.backHome') }}
        </NavigationLink>
        <button class="btn-primary" @click="printResume" id="resume-print-action-btn">
          <Icon name="printer" /> {{ t('resume.toolbar.print') }}
        </button>
      </div>

      <header class="resume-profile-header">
        <div class="profile-main-info">
          <div class="name-block">
            <h1 class="profile-name">Fay Chung</h1>
            <p class="profile-title">{{ t('resume.profile.title') }}</p>
          </div>
          <p class="profile-summary">{{ t('resume.profile.summary') }}</p>
        </div>

        <div class="profile-contact-grid">
          <div class="contact-item">
            <Icon name="mail" class="contact-icon" />
            <a href="mailto:york870198@gmail.com" class="contact-link">york870198@gmail.com</a>
          </div>
          <div class="contact-item">
            <Icon name="pin" class="contact-icon" />
            <span>{{ t('resume.concise.location') }}</span>
          </div>
          <div class="contact-item">
            <Icon name="code" class="contact-icon" />
            <a href="https://github.com/york870198" target="_blank" rel="noopener noreferrer" class="contact-link">
              github.com/york870198<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
            </a>
          </div>
          <div class="contact-item">
            <Icon name="briefcase" class="contact-icon" />
            <a href="https://www.linkedin.com/in/fay-chung-682698224/" target="_blank" rel="noopener noreferrer" class="contact-link">
              LinkedIn: Fay Chung<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
            </a>
          </div>
          <div class="contact-item">
            <Icon name="document" class="contact-icon" />
            <a href="https://york870198.github.io/portfolio/" target="_blank" rel="noopener noreferrer" class="contact-link">
              york870198.github.io/portfolio<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
            </a>
          </div>
        </div>
      </header>

      <div class="resume-sections-flow">
        <section class="resume-section" aria-labelledby="resume-experience-title">
          <h2 id="resume-experience-title" class="resume-section-title">{{ t('experience.heading') }}</h2>
          <WorkExperience compact :heading-level="3" />
        </section>

        <section class="resume-section" aria-labelledby="resume-project-title">
          <h2 id="resume-project-title" class="resume-section-title">{{ t('resume.concise.projectTitle') }}</h2>
          <div class="section-content-flow">
            <PersonalProject project="mountainDog" compact :heading-level="3" />
            <PersonalProject project="scratchTicketBoard" compact :heading-level="3" />
          </div>
        </section>

        <section class="resume-section" aria-labelledby="resume-skills-title">
          <h2 id="resume-skills-title" class="resume-section-title">{{ t('common.nav.skills') }}</h2>
          <SkillGrid compact />
        </section>

        <section class="resume-section resume-body" aria-labelledby="resume-development-title">
          <h2 id="resume-development-title" class="resume-section-title">{{ t('resume.concise.developmentTitle') }}</h2>
          <ul>
            <li>{{ t('resume.concise.uxCourse') }}</li>
            <li><strong>Tauri{{ t('common.labelSeparator') }}</strong> {{ t('resume.concise.tauri') }}</li>
            <li><strong>Flutter{{ t('common.labelSeparator') }}</strong> {{ t('resume.concise.flutter') }}</li>
          </ul>
        </section>

        <section class="resume-section resume-body" aria-labelledby="resume-work-title">
          <h2 id="resume-work-title" class="resume-section-title">{{ t('resume.concise.workTitle') }}</h2>
          <p>{{ t('resume.concise.work') }}</p>
          <p>{{ t('resume.concise.remoteExperience') }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.resume-page {
  padding: 2.5rem 0 5rem;
}

.resume-container {
  max-width: 960px;
}

.resume-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 0.75rem 1.25rem;
  background: var(--bg-surface);
}

.toolbar-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  font-weight: 600;
  color: var(--text-primary);
}

.toolbar-link:hover {
  color: var(--accent-text);
}

.resume-profile-header {
  padding: 2rem;
  background: var(--bg-surface);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.profile-main-info {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.name-block {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1.25rem;
}

.profile-name {
  font-size: clamp(2rem, 4vw, 2.75rem);
  letter-spacing: -0.03em;
}

.profile-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--accent-text);
}

.profile-summary {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 65ch;
}

.profile-contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.5rem 1.25rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 44px;
  font-size: 0.9375rem;
  color: var(--text-secondary);
}

.contact-icon {
  color: var(--accent-text);
  font-size: 1.05rem;
}

.contact-link {
  color: var(--text-primary);
  font-weight: 500;
  text-decoration: underline;
}

.contact-link:hover {
  color: var(--accent-text);
}

.resume-sections-flow {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.resume-section {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.resume-section-title {
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.section-content-flow {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.resume-body {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.75;
}

.resume-body ul {
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.resume-body strong {
  color: var(--text-primary);
}

@media (max-width: 540px) {
  .resume-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .resume-profile-header {
    padding: 1.25rem;
  }
}

@media print {
  .resume-page {
    padding: 0 !important;
  }

  .resume-profile-header {
    padding: 1.25rem !important;
    margin-bottom: 1.5rem !important;
    border: 1px solid var(--border-print) !important; /* taste-skill-ignore */
    background: #ffffff !important;
  }

  .contact-item {
    min-height: auto !important;
  }

  .resume-sections-flow {
    gap: 1.75rem !important;
  }

  .resume-section-title {
    break-after: avoid !important;
    page-break-after: avoid !important;
  }
}
</style>
