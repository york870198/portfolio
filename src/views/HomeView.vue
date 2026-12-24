<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { onMounted, onUnmounted, ref } from 'vue'
import NavigationLink from '@/components/NavigationLink.vue'
import QuickContact from '@/components/QuickContact.vue'
import WorkExperience from '@/components/WorkExperience.vue'
import PersonalProject from '@/components/PersonalProject.vue'
import SkillGrid from '@/components/SkillGrid.vue'
import scratchTicketBoardPreview from '@/assets/scratch-ticket-board.png'
import scratchTicketBoardWebp800 from '@/assets/scratch-ticket-board-800.webp'
import scratchTicketBoardWebpFull from '@/assets/scratch-ticket-board.webp'

type WorkItemId = 'scratchTicketBoard' | 'mountainDog' | 'vue3Rebuild'

const activeWork = ref<WorkItemId>('scratchTicketBoard')
const pageRoot = ref<HTMLElement>()
let revealObserver: IntersectionObserver | undefined

const workItems: { id: WorkItemId; titleKey: string; metaKey: string }[] = [
  { id: 'scratchTicketBoard', titleKey: 'projects.scratchTicketBoard.title', metaKey: 'projects.scratchTicketBoard.shortMeta' },
  { id: 'mountainDog', titleKey: 'projects.mountainDog.title', metaKey: 'projects.mountainDog.shortMeta' },
  { id: 'vue3Rebuild', titleKey: 'projects.vue3Rebuild.title', metaKey: 'projects.vue3Rebuild.shortMeta' }
]

function navigateWork(event: KeyboardEvent, id: WorkItemId) {
  const index = workItems.findIndex(item => item.id === id)
  let next = index
  switch (event.key) {
    case 'ArrowDown': next = (index + 1) % workItems.length; break
    case 'ArrowUp': next = (index + workItems.length - 1) % workItems.length; break
    case 'Home': next = 0; break
    case 'End': next = workItems.length - 1; break
    default: return
  }
  event.preventDefault()
  activeWork.value = workItems[next]!.id
  pageRoot.value?.querySelector<HTMLButtonElement>(`#work-tab-${activeWork.value}`)?.focus()
}

const socialLinks = [
  { id: 'github', name: 'GitHub', url: 'https://github.com/york870198', descKey: 'contact.links.github' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/fay-chung-682698224/', descKey: 'contact.links.linkedin' },
  { id: 'cake', name: 'Cake', url: 'https://www.cake.me/me/fayang', descKey: 'contact.links.cake' }
]

onMounted(() => {
  const root = pageRoot.value
  if (!root || typeof IntersectionObserver === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const targets = [...root.querySelectorAll<HTMLElement>('[data-reveal]')]
  if (!targets.length) return

  root.classList.add('reveal-ready')
  revealObserver = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible')
          revealObserver?.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
  )

  for (const el of targets) revealObserver.observe(el)
})

onUnmounted(() => {
  revealObserver?.disconnect()
})

const { t } = useI18n({ useScope: 'global' })
</script>

<template>
  <div ref="pageRoot" class="home-page">
    <!-- First Viewport: Monumental Identity + 4-Column Specification Ledger + Interactive Work Stage -->
    <section class="hero-band" aria-labelledby="hero-heading">
      <div class="container">
        <div class="hero-header">
          <h1 id="hero-heading" class="hero-name motion-enter">Fay Chung</h1>
          <div class="hero-intro motion-enter motion-delay-1">
            <p class="hero-role">{{ t('hero.role') }}</p>
            <p class="hero-summary">{{ t('hero.summary') }}</p>
            <div class="hero-mobile-cta">
              <NavigationLink :to="{ path: '/resume', query: { print: 'true' } }" class="btn-primary">{{ t('common.navbar.downloadResume') }}</NavigationLink>
            </div>
          </div>
        </div>

        <dl class="spec-ledger motion-enter motion-delay-2">
          <div class="spec-cell">
            <dt class="spec-label">{{ t('hero.spec.tenureLabel') }}</dt>
            <dd class="spec-value tnum">{{ t('hero.spec.tenureValue') }}</dd>
          </div>
          <div class="spec-cell">
            <dt class="spec-label">{{ t('hero.spec.stackLabel') }}</dt>
            <dd class="spec-value">{{ t('hero.spec.stackValue') }}</dd>
          </div>
          <div class="spec-cell">
            <dt class="spec-label">{{ t('hero.spec.emailLabel') }}</dt>
            <dd class="spec-value">
              <QuickContact id="hero-email-copy" email="york870198@gmail.com" variant="inline" />
            </dd>
          </div>
          <div class="spec-cell">
            <dt class="spec-label">{{ t('hero.spec.modeLabel') }}</dt>
            <dd class="spec-value">{{ t('hero.spec.modeValue') }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Selected Work Interactive Stage + Personal Projects Specification Strip -->
    <section id="projects" class="section-block projects-section" aria-labelledby="projects-heading">
      <div class="container">
        <h2 id="projects-heading" class="sr-only">{{ t('projects.heading') }}</h2>

        <div class="work-stage motion-enter motion-delay-3">
          <div class="work-ledger" role="tablist" aria-orientation="vertical" :aria-label="t('projects.switcherLabel')">
            <button
              v-for="item in workItems"
              :key="item.id"
              :id="`work-tab-${item.id}`"
              type="button"
              role="tab"
              :aria-selected="activeWork === item.id"
              :tabindex="activeWork === item.id ? 0 : -1"
              :aria-controls="`work-panel-${item.id}`"
              :class="['ledger-row', { 'is-active': activeWork === item.id }]"
              @click="activeWork = item.id"
              @keydown="navigateWork($event, item.id)"
            >
              <span class="ledger-indicator" aria-hidden="true"></span>
              <span class="ledger-copy">
                <span class="ledger-title">{{ t(item.titleKey) }}</span>
                <span class="ledger-meta tnum">{{ t(item.metaKey) }}</span>
              </span>
            </button>
          </div>

          <div class="stage-viewport">
            <div
              id="work-panel-scratchTicketBoard"
              role="tabpanel"
              :tabindex="activeWork === 'scratchTicketBoard' ? 0 : -1"
              :aria-hidden="activeWork !== 'scratchTicketBoard'"
              :inert="activeWork !== 'scratchTicketBoard'"
              aria-labelledby="work-tab-scratchTicketBoard"
              :class="['stage-panel', { 'is-hidden': activeWork !== 'scratchTicketBoard' }]"
            >
              <figure class="stage-figure" data-ui>
                <div class="stage-media-frame">
                  <picture>
                    <source
                      type="image/webp"
                      :srcset="`${scratchTicketBoardWebp800} 800w, ${scratchTicketBoardWebpFull} 1856w`"
                      sizes="(max-width: 1040px) calc(100vw - 2.5rem), (max-width: 1376px) 54vw, 720px"
                    />
                    <img
                      :src="scratchTicketBoardPreview"
                      :alt="t('projects.scratchTicketBoard.previewAlt')"
                      width="1856"
                      height="1157"
                      fetchpriority="high"
                      decoding="async"
                    />
                  </picture>
                </div>
                <figcaption class="stage-caption">
                  <span>{{ t('projects.scratchTicketBoard.previewCaption') }}</span>
                  <div class="stage-links">
                    <a :href="scratchTicketBoardPreview" target="_blank" rel="noopener noreferrer" class="stage-link">
                      {{ t('projects.scratchTicketBoard.openPreview') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                    </a>
                    <a href="https://www.npmjs.com/package/scratch-ticket-board" target="_blank" rel="noopener noreferrer" class="stage-link">
                      npm<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                    </a>
                    <a href="https://github.com/york870198/scratch-ticket-board" target="_blank" rel="noopener noreferrer" class="stage-link">
                      GitHub<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                    </a>
                  </div>
                </figcaption>
              </figure>
            </div>

            <div
              id="work-panel-mountainDog"
              role="tabpanel"
              :tabindex="activeWork === 'mountainDog' ? 0 : -1"
              :aria-hidden="activeWork !== 'mountainDog'"
              :inert="activeWork !== 'mountainDog'"
              aria-labelledby="work-tab-mountainDog"
              :class="['stage-panel', 'stage-spec-sheet', { 'is-hidden': activeWork !== 'mountainDog' }]"
            >
              <p class="stage-status tnum">{{ t('projects.mountainDog.period') }}</p>
              <h3 class="stage-heading">{{ t('projects.mountainDog.title') }}</h3>
              <p class="stage-lead tnum">{{ t('projects.mountainDog.outcome') }}</p>
              <p class="stage-meta">{{ t('projects.mountainDog.stack') }}</p>
              <div class="stage-actions">
                <a
                  href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="stage-link"
                >
                  {{ t('projects.mountainDog.visitGooglePlay') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                </a>
                <a
                  href="https://indie-dev-fayang.com/mountaindog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="stage-link"
                >
                  {{ t('projects.mountainDog.visitDeveloperSite') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                </a>
              </div>
            </div>

            <div
              id="work-panel-vue3Rebuild"
              role="tabpanel"
              :tabindex="activeWork === 'vue3Rebuild' ? 0 : -1"
              :aria-hidden="activeWork !== 'vue3Rebuild'"
              :inert="activeWork !== 'vue3Rebuild'"
              aria-labelledby="work-tab-vue3Rebuild"
              :class="['stage-panel', 'stage-spec-sheet', { 'is-hidden': activeWork !== 'vue3Rebuild' }]"
            >
              <p class="stage-status tnum">{{ t('experience.period') }} · {{ t('experience.promotion') }}</p>
              <h3 class="stage-heading">{{ t('experience.projectTitle') }}</h3>
              <p class="stage-lead">{{ t('projects.vue3Rebuild.summary') }}</p>
              <p class="stage-meta">{{ t('experience.outcome') }}</p>
              <NavigationLink :to="{ path: '/', hash: '#experience' }" class="stage-jump-link">
                {{ t('projects.vue3Rebuild.readFull') }}
              </NavigationLink>
            </div>
          </div>
        </div>

        <!-- Personal project specifications sit side-by-side below the interactive preview stage. -->
        <div class="projects-catalog">
          <div data-reveal>
            <PersonalProject project="scratchTicketBoard" :heading-level="3" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <PersonalProject project="mountainDog" :heading-level="3" />
          </div>
        </div>
      </div>
    </section>

    <!-- Work Experience & Cross-Functional Collaboration -->
    <section id="experience" class="section-block" aria-labelledby="experience-heading">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 id="experience-heading" class="section-title">{{ t('experience.heading') }}</h2>
        </div>
        <div data-reveal data-reveal-delay="1">
          <WorkExperience :heading-level="3" />
        </div>
      </div>
    </section>

    <!-- Technical Skills & Real Project Proof -->
    <section id="skills" class="section-block" aria-labelledby="skills-heading">
      <div class="container">
        <div class="section-header" data-reveal>
          <h2 id="skills-heading" class="section-title">{{ t('skills.heading') }}</h2>
          <p class="section-subtitle">{{ t('skills.subtitle') }}</p>
        </div>

        <div data-reveal data-reveal-delay="1">
          <SkillGrid />
        </div>

        <div class="skills-evidence">
          <h3 class="subsection-title" data-reveal>{{ t('skills.proof.heading') }}</h3>
          <div class="proof-list">
            <div class="proof-item" data-reveal>
              <p class="proof-name">{{ t('skills.proof.vueTitle') }}</p>
              <p class="proof-detail">{{ t('skills.proof.vueDetail') }}</p>
              <NavigationLink :to="{ path: '/', hash: '#experience' }" id="work-evidence-link" class="proof-link">
                {{ t('skills.proof.vueLink') }}
              </NavigationLink>
            </div>

            <div class="proof-item" data-reveal data-reveal-delay="1">
              <p class="proof-name">{{ t('skills.proof.toolTitle') }}</p>
              <p class="proof-detail">{{ t('skills.proof.toolDetail') }}</p>
              <NavigationLink :to="{ path: '/', hash: '#scratch-ticket-board' }" id="tool-evidence-link" class="proof-link">
                {{ t('skills.proof.toolLink') }}
              </NavigationLink>
            </div>

            <div class="proof-item" data-reveal data-reveal-delay="2">
              <p class="proof-name">{{ t('skills.proof.appTitle') }}</p>
              <p class="proof-detail">{{ t('skills.proof.appDetail') }}</p>
              <a
                href="https://play.google.com/store/apps/details?id=com.fayang.mountaindoggame"
                target="_blank"
                rel="noopener noreferrer"
                class="proof-link"
              >
                {{ t('skills.proof.appLink') }}<span class="sr-only">{{ t('common.opensInNewTab') }}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact & Taipei Work Conditions -->
    <section id="contact" class="section-block contact-section" aria-labelledby="contact-heading">
      <div class="container">
        <div class="contact-band">
          <div class="contact-primary" data-reveal>
            <h2 id="contact-heading" class="section-title">{{ t('contact.heading') }}</h2>
            <p class="contact-lead">{{ t('contact.lead') }}</p>

            <div class="contact-actions">
              <QuickContact
                id="quick-contact-btn"
                email="york870198@gmail.com"
                label="york870198@gmail.com"
                variant="ink"
              />
              <NavigationLink to="/resume" class="contact-resume-link">
                {{ t('contact.resumeLink') }}
              </NavigationLink>
            </div>

            <ul class="social-list">
              <li v-for="link in socialLinks" :key="link.id">
                <a
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-item"
                >
                  <span class="social-name">{{ link.name }}</span>
                  <span class="social-desc">{{ t(link.descKey) }}</span>
                  <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
                </a>
              </li>
            </ul>
          </div>

          <dl class="conditions-list" data-reveal data-reveal-delay="1">
            <div class="condition-row">
              <dt>{{ t('contact.conditions.locationLabel') }}</dt>
              <dd>{{ t('contact.conditions.locationValue') }}</dd>
            </div>
            <div class="condition-row">
              <dt>{{ t('contact.conditions.modeLabel') }}</dt>
              <dd>{{ t('contact.conditions.modeValue') }}</dd>
            </div>
            <div class="condition-row">
              <dt>{{ t('contact.conditions.commuteLabel') }}</dt>
              <dd>{{ t('contact.conditions.commuteValue') }}</dd>
            </div>
            <div class="condition-row">
              <dt>{{ t('contact.conditions.remoteLabel') }}</dt>
              <dd>{{ t('contact.conditions.remoteValue') }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding-bottom: clamp(4rem, 8vw, 6.5rem);
}

/* First Viewport: Monumental Identity Header + 4-Column Specification Ledger */
.hero-band {
  padding-top: clamp(1.15rem, 2vw, 1.75rem);
}

.hero-header {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(1.25rem, 3vw, 3rem);
  align-items: end;
}

.hero-name {
  font-size: var(--text-display);
  font-weight: 700;
  line-height: 0.96;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.hero-intro {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-bottom: 0.35rem;
}

.hero-role {
  font-size: var(--text-lead);
  font-weight: 600;
  line-height: 1.25;
  color: var(--text-secondary);
}

.hero-summary {
  font-size: var(--text-body);
  line-height: 1.6;
  color: var(--text-primary);
  max-width: var(--measure-prose);
}

.hero-mobile-cta {
  display: none;
  margin-top: 0.35rem;
}

.spec-ledger {
  margin-top: clamp(1.25rem, 2vw, 1.75rem);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14.5rem, 100%), 1fr));
  gap: 2px;
  background: var(--bg-primary);
}

.spec-cell {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.3rem;
  padding: 0.95rem 1.25rem;
  background: var(--bg-surface);
}

.spec-label {
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--text-muted);
}

.spec-value {
  min-width: 0;
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.4;
  overflow-wrap: break-word;
}

/* Selected Work Asymmetric Interactive Stage */
.projects-section {
  padding-top: clamp(1.25rem, 2vw, 1.75rem);
}

.work-stage {
  display: grid;
  grid-template-columns: minmax(0, 0.42fr) minmax(0, 0.58fr);
  gap: clamp(1.5rem, 3.2vw, 3rem);
  align-items: start;
}

.work-ledger {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ledger-row {
  display: grid;
  grid-template-columns: 12px minmax(0, 1fr);
  align-items: start;
  gap: 0.9rem;
  width: 100%;
  min-height: 74px;
  padding: 1.15rem 1.25rem;
  text-align: left;
  background: transparent;
  color: var(--text-primary);
  border-radius: var(--radius-control);
}

.ledger-row:hover {
  background: var(--bg-surface);
}

.ledger-row.is-active {
  background: var(--bg-surface-strong);
}

.ledger-indicator {
  width: 11px;
  height: 11px;
  margin-top: 0.42rem;
  background: transparent;
  border: 2px solid var(--text-muted);
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.ledger-row.is-active .ledger-indicator {
  background: var(--accent-primary);
  border-color: var(--accent-primary);
}

.ledger-copy {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.ledger-title {
  font-size: var(--text-lead);
  font-weight: 700;
  line-height: 1.25;
  color: var(--text-primary);
}

.ledger-meta {
  font-size: var(--text-small);
  line-height: 1.45;
  color: var(--text-secondary);
}

.stage-viewport {
  display: grid;
  min-width: 0;
}

.stage-panel {
  grid-area: 1 / 1;
  min-width: 0;
  transition: opacity 220ms var(--ease-out);
}

.stage-panel.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.stage-figure {
  margin: 0;
}

.stage-media-frame {
  padding: clamp(0.45rem, 0.9vw, 0.75rem);
  background: var(--bg-surface);
}

.stage-figure img {
  display: block;
  width: 100%;
  height: auto;
  background: var(--bg-primary);
  transition: filter var(--transition-fast);
}

:global([data-theme="dark"]) .stage-figure img {
  filter: brightness(0.86);
}

.stage-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem 1rem;
  margin-top: 0.55rem;
  font-size: var(--text-small);
  color: var(--text-secondary);
}

.stage-links,
.stage-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.65rem;
}

.stage-link,
.stage-jump-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: underline;
}

.stage-links .stage-link {
  min-width: 44px;
  justify-content: center;
  padding-inline: 0.35rem;
}

.stage-actions .stage-link {
  padding-right: 0.5rem;
}

.stage-link:hover,
.stage-jump-link:hover {
  color: var(--accent-text);
}

.stage-spec-sheet {
  padding: clamp(1.75rem, 3.2vw, 2.75rem);
  background: var(--bg-surface);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.9rem;
}

.stage-status {
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--accent-text);
}

.stage-heading {
  font-size: var(--text-lead);
}

.stage-lead {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-primary);
  max-width: var(--measure-prose);
}

.stage-meta {
  font-size: var(--text-body);
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: var(--measure-prose);
}

.projects-catalog {
  margin-top: clamp(2.75rem, 4.5vw, 4rem);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.projects-catalog > div {
  display: flex;
}

.projects-catalog :deep(.personal-project) {
  width: 100%;
}

/* General Section Rhythm */
.section-block + .section-block {
  margin-top: clamp(5rem, 9vw, 8.5rem);
}

.section-header {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

.section-title {
  font-size: var(--text-heading);
  letter-spacing: -0.025em;
}

.section-subtitle {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: var(--measure-prose);
}

.subsection-title {
  font-size: var(--text-lead);
  font-weight: 700;
  margin-bottom: 1.1rem;
}

/* Skills Proof & Beyond */
.skills-evidence {
  margin-top: clamp(2.5rem, 4.5vw, 3.75rem);
}

.proof-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.proof-item {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 1.15rem 1.25rem;
  background: var(--bg-surface);
}

.proof-name {
  font-weight: 700;
  font-size: var(--text-body);
  color: var(--text-primary);
}

.proof-detail {
  font-size: var(--text-small);
  line-height: 1.55;
  color: var(--text-secondary);
  max-width: var(--measure-prose);
  flex: 1;
}

.proof-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  min-height: 44px;
  font-size: var(--text-small);
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: underline;
  white-space: nowrap;
}

.proof-link:hover {
  color: var(--accent-text);
}

/* Contact Closing Band */
.contact-band {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  padding: clamp(2rem, 4vw, 3.5rem);
  background: var(--bg-surface);
}

.contact-primary {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-lead {
  font-size: var(--text-body);
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: var(--measure-prose);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 0.25rem;
}

.contact-resume-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: underline;
}

.contact-resume-link:hover {
  color: var(--accent-text);
}

.social-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.social-item {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  min-height: 48px;
  padding: 0.65rem 1rem;
  background: var(--bg-primary);
}

.social-item:hover {
  background: var(--bg-surface-strong);
}

.social-name {
  font-weight: 700;
  font-size: var(--text-body);
  color: var(--text-primary);
}

.social-desc {
  font-size: var(--text-small);
  color: var(--text-secondary);
}

.conditions-list {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.1rem;
}

.condition-row {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  background: var(--bg-primary);
}

.condition-row dt {
  font-size: var(--text-small);
  font-weight: 500;
  color: var(--text-muted);
}

.condition-row dd {
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.5;
}

@media (max-width: 65em) {
  .spec-ledger {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .work-stage {
    grid-template-columns: 1fr;
  }

  .stage-viewport {
    display: block;
  }

  .stage-panel.is-hidden {
    display: none;
  }

  .stage-spec-sheet {
    justify-content: flex-start;
  }

  .projects-catalog {
    grid-template-columns: 1fr;
  }

  .proof-list {
    grid-template-columns: 1fr;
  }

  .contact-band {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 51.25em) {
  .hero-header {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}

@media (max-width: 37.5em) {
  .hero-mobile-cta {
    display: block;
  }
}

@media (max-width: 35em) {
  .spec-ledger {
    grid-template-columns: 1fr;
  }

  .spec-cell {
    display: grid;
    grid-template-columns: minmax(4.5rem, 0.25fr) minmax(0, 1fr);
    align-items: baseline;
    gap: 0.25rem 0.75rem;
    padding: 0.65rem 0.9rem;
  }

  .ledger-row {
    padding: 0.95rem 1rem;
  }
}

@media (max-width: 22.4375em) {
  .spec-cell {
    grid-template-columns: 1fr;
    gap: 0.25rem;
  }
}
</style>
