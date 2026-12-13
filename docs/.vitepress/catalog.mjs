import { posix } from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import groups from './groups.json' with { type: 'json' }
import { versions, intro } from './versions.mjs'

export const docsDir = fileURLToPath(new URL('../', import.meta.url))
export const articles = new Map()
export const guides = new Map()
export const sidebar = {}

function page(link, collection) {
  const markdown = readFileSync(docsDir + link + '.md', 'utf8')
  const text = markdown.match(/^# (.+)$/m)[1].replace(/ \{#[^}]+\}$/, '')
  collection.set(link, { text, markdown })
  return { text, link }
}

const order = ['getting-started', 'content-writing', 'configuration', 'features', 'integrations', 'deployment', 'migration', 'faq', 'reference']

for (const lang of ['cn', 'en']) {
  const base = lang === 'cn' ? '/cn/docs/' : '/docs/'
  const guide = '/' + lang + '/guide/'
  const overview = ['what-is-solitude', 'getting-started', 'reference'].map(slug => page(guide + slug, guides))
  sidebar[guide] = [
    { text: lang === 'cn' ? '入门' : 'Introduction', items: overview },
    { text: lang === 'cn' ? '版本指南' : 'Edition guides', items: versions.map(({ id, name }) => ({ text: name, link: base + id + intro })) }
  ]

  for (const { id, name } of versions) {
    function section(path) {
      const group = groups[path]
      if (!group) return page(base + path, articles)
      return { text: group[lang], items: group.pages.map(page => section(posix.join(path, page))) }
    }
    const items = order.filter(key => groups[id + '/' + key]).map(key => section(id + '/' + key))
    items[0].text = name + ' · ' + items[0].text
    sidebar[base + id + '/'] = items
  }
}
