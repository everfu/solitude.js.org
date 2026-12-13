import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { articles, guides } from './catalog.mjs'
import { versions, intro } from './versions.mjs'
import { legacy } from './legacy.mjs'

export const aliases = new Map([['/', '/cn/']])
for (const prefix of ['', '/cn']) {
  const docs = prefix + '/docs'
  aliases.set(docs, docs + '/astro' + intro)
  for (const { id } of versions) aliases.set(docs + '/' + id, docs + '/' + id + intro)
  for (const route of articles.keys()) {
    if (route.startsWith(docs + '/hexo/')) aliases.set(route.replace('/hexo/', '/'), route)
  }
  for (const [from, to] of legacy) {
    aliases.set(prefix + from, docs + '/hexo' + to)
    if (from.includes('/comment/')) aliases.set(prefix + from.toLowerCase(), docs + '/hexo' + to)
  }
}
for (const [from, to] of [...aliases]) {
  if (from.startsWith('/docs')) aliases.set('/en' + from, to)
}
for (const route of articles.keys()) {
  if (route.startsWith('/docs/')) aliases.set('/en' + route, route)
}

export async function emitStaticFiles(outDir, origin) {
  async function write(path, content) {
    const file = join(outDir, path)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, content)
  }
  for (const [from, to] of aliases) {
    const output = from === '/' ? 'index.html' : from + '.html'
    await write(output, `<!doctype html><meta charset="utf-8"><title>Solitude</title><link rel="canonical" href="${origin}${to}"><script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">Solitude Docs</a>`)
  }
  await write('_redirects', [...aliases].map(([from, to]) => `${from} ${to} 301!`).join('\n') + '\n')
  const index = ['# Solitude Docs']
  const full = []
  for (const [route, { text, markdown: source }] of [...guides, ...articles]) {
    // Keep component-based previews usable in the plain Markdown downloads.
    const markdown = source.replace(/^<ThemePreview edition="(\w+)" \/>$/gm, (_, name) =>
      `![${name} Solitude](${origin}/showcase/${name.toLowerCase()}-home.webp)`)
    await write(route + '.md', markdown)
    await write('llms.mdx' + route + '/content.md', markdown)
    index.push(`- [${text}](${origin}${route}.md)`)
    full.push(`${origin}${route}\n\n${markdown}`)
  }
  await write('llms.txt', index.join('\n'))
  await write('llms-full.txt', full.join('\n\n'))
  await write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
}
