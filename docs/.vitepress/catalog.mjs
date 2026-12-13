import { posix } from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import groups from './groups.json' with { type: 'json' }
import { versions } from './versions.mjs'

export const docsDir = fileURLToPath(new URL('../', import.meta.url))
export const articles = new Map()
export const sidebar = {}
const order = ['getting-started', 'configuration', 'content-writing', 'deployment', 'features', 'integrations', 'migration', 'faq', 'reference']

for (const lang of ['cn', 'en']) {
  const base = lang === 'cn' ? '/cn/docs/' : '/docs/'
  for (const { id, name } of versions) {
    function section(path) {
      const group = groups[path]
      if (!group) {
        const link = base + path
        const markdown = readFileSync(docsDir + link + '.md', 'utf8')
        const text = markdown.match(/^# (.+)$/m)[1]
        articles.set(link, { text, markdown })
        return { text, link }
      }
      return { text: group[lang], collapsed: !path.endsWith('/getting-started'), items: group.pages.map(page => section(posix.join(path, page))) }
    }
    const items = order.filter(key => groups[id + '/' + key]).map(key => section(id + '/' + key))
    items[0].text = name + ' · ' + items[0].text
    sidebar[base + id + '/'] = items
  }
}
