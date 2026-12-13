import { useData } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import { versions } from '../versions.mjs'

// Only the quickstart opts in. Keep VitePress's native radio inputs and copy buttons.
export function useEditionTabs() {
  const { frontmatter } = useData()
  function sync(event) {
    if (!frontmatter.value.editionTabs) return
    const input = event.target
    if (!input.matches('.vp-code-group .tabs input')) return
    const name = input.labels[0]?.textContent.trim()
    if (!versions.some(version => version.name === name)) return

    const top = input.labels[0].getBoundingClientRect().top
    for (const group of document.querySelectorAll('.vp-doc .vp-code-group')) {
      const tabs = [...group.querySelectorAll('.tabs input')]
      const index = tabs.findIndex(tab => tab.labels[0]?.textContent.trim() === name)
      if (index < 0 || tabs[index].checked) continue
      tabs[index].checked = true
      const blocks = group.querySelector('.blocks').children
      Array.from(blocks).forEach((block, i) => block.classList.toggle('active', i === index))
    }
    // Switching the directory tree above the current tab can change the page height.
    window.scrollBy({ top: input.labels[0].getBoundingClientRect().top - top, behavior: 'instant' })
  }
  onMounted(() => document.addEventListener('change', sync))
  onUnmounted(() => document.removeEventListener('change', sync))
}
