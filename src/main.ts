import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import i18n from '@/i18n'
// Self-hosted display & UI sans matched to the approved Industrial Spec Sheet comp.
import '@/assets/fonts/vend-sans.css'
import '@/style.css'

const app = createApp(App)

app.use(i18n)
app.use(router)

// Render the initial route and shell together so layout does not jump after first paint.
router.isReady().then(() => app.mount('#app'))
