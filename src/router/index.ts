import { createRouter, createWebHistory, type RouterHistory, type RouteRecordRaw } from 'vue-router'
import i18n from '@/i18n'
import { normalizeLocaleRoute, resolveLocale } from '@/i18n/locale'

export interface NavRouteItem {
  path: string
  hash: string
  name: string
  titleKey: string
}

export const navRoutes: NavRouteItem[] = [
  { path: '/', hash: '#projects', name: 'projects', titleKey: 'common.nav.projects' },
  { path: '/', hash: '#experience', name: 'experience', titleKey: 'common.nav.experience' },
  { path: '/', hash: '#skills', name: 'skills', titleKey: 'common.nav.skills' },
  { path: '/', hash: '#contact', name: 'contact', titleKey: 'common.nav.contact' }
]

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { titleKey: 'common.metadata.homeTitle' }
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import('@/views/ResumeView.vue'),
    meta: { titleKey: 'common.metadata.resumeTitle' }
  },
  // Legacy 5W1H routes redirect cleanly to corresponding single-page sections while keeping query/hash.
  {
    path: '/who',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash })
  },
  {
    path: '/about',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash })
  },
  {
    path: '/when',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash || '#experience' })
  },
  {
    path: '/what',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash || '#skills' })
  },
  {
    path: '/where',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash || '#contact' })
  },
  {
    path: '/why',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash || '#experience' })
  },
  {
    path: '/how',
    redirect: to => ({ path: '/', query: to.query, hash: to.hash || '#experience' })
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { titleKey: 'common.metadata.notFoundTitle' }
  }
]

export function createPortfolioRouter(history: RouterHistory = createWebHistory(import.meta.env.BASE_URL)) {
  const router = createRouter({
    history,
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.path === from.path && to.hash === from.hash) return false
      if (to.hash) return {
        el: to.hash,
        top: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 96,
        behavior: 'instant'
      }
      return { top: 0, behavior: 'instant' }
    }
  })

  // Normalize language and static directory URLs in a single redirect.
  router.beforeEach(to => normalizeLocaleRoute(to))

  // Only successful, confirmed URLs can change the site's language.
  router.afterEach((to, _from, failure) => {
    if (failure) return
    const locale = resolveLocale(to.query.lang)
    i18n.global.locale.value = locale
    document.documentElement.lang = locale
    document.title = typeof to.meta.titleKey === 'string'
      ? i18n.global.t(to.meta.titleKey)
      : 'Fay Chung | Senior Frontend Engineer'
    document.querySelector('meta[name="description"]')?.setAttribute('content', i18n.global.t('common.metadata.description'))
  })

  return router
}

export default createPortfolioRouter()
