import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import NotFound from './components/NotFound.vue'

import './style.css'
import './custom.css'

export default {
  extends: DefaultTheme,

  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'not-found': () => h(NotFound)
    })
  },

  enhanceApp({ app, router, siteData }) {
    // Your app enhancements
  }
} satisfies Theme
