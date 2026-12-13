import DocLayout from './DocLayout.vue'
import DefaultTheme from 'vitepress/theme'
import DocsHome from './DocsHome.vue'
import LanguageLink from './LanguageLink.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout: DocLayout,
  enhanceApp({ app }) {
    app.component('DocsHome', DocsHome)
    app.component('LanguageLink', LanguageLink)
  }
}
