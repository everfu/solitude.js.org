import DefaultTheme from 'vitepress/theme'
import { useEditionTabs } from './useEditionTabs.js'
import ThemePreview from './ThemePreview.vue'
import 'virtual:group-icons.css'
import './style.css'

export default {
  extends: DefaultTheme,
  setup: useEditionTabs,
  enhanceApp({ app }) {
    app.component('ThemePreview', ThemePreview)
  }
}
