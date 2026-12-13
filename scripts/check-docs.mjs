// Run against the production output so VitePress itself determines heading IDs and URLs.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { articles, docsDir, guides } from '../docs/.vitepress/catalog.mjs'
import { aliases } from '../docs/.vitepress/static.mjs'
import { versions, intro } from '../docs/.vitepress/versions.mjs'

const dist = join(docsDir, '.vitepress/dist')
const html = new Map()
for (const prefix of ['/docs', '/cn/docs']) {
  for (const file of readdirSync(docsDir + prefix, { recursive: true })) {
    if (file.endsWith('.md')) assert(articles.has(prefix + '/' + file.slice(0, -3)), 'Missing sidebar entry: ' + file)
  }
}
for (const route of articles.keys()) {
  const twin = route.startsWith('/cn/') ? route.slice(3) : '/cn' + route
  assert(articles.has(twin), 'Missing translation: ' + route)
  html.set(route, readFileSync(dist + route + '.html', 'utf8'))
}
for (const route of guides.keys()) {
  const twin = route.startsWith('/cn/') ? route.replace('/cn/', '/en/') : route.replace('/en/', '/cn/')
  assert(guides.has(twin), 'Missing guide translation: ' + route)
  html.set(route, readFileSync(dist + route + '.html', 'utf8'))
}
for (const locale of ['/cn', '/en']) {
  html.set(locale + '/', readFileSync(dist + locale + '/index.html', 'utf8'))
  html.set(locale + '/resources', readFileSync(dist + locale + '/resources.html', 'utf8'))
  const home = html.get(locale + '/')
  assert(home.includes(`href="${locale}/resources"`), 'Missing showcase link: ' + locale)
  for (const { id } of versions) {
    const link = (locale === '/cn' ? '/cn/docs/' : '/docs/') + id + intro
    assert(home.includes(`href="${link}"`), 'Missing edition link: ' + link)
  }
}
for (const { id } of versions) {
  for (const mode of ['home', 'article', 'mobile']) {
    const file = `showcase/${id}-${mode}.webp`
    assert(existsSync(join(dist, file)), 'Missing preview: ' + file)
  }
}
const redirects = readFileSync(join(dist, '_redirects'), 'utf8').trim().split(/\r?\n/)
assert.deepEqual(redirects, Array.from(aliases, ([from, to]) => `${from} ${to} 301!`),
  'Netlify redirects must match the static aliases and override the fallback HTML files')
for (const [from, to] of aliases) {
  assert(html.has(to), 'Invalid redirect: ' + from)
  const page = readFileSync(join(dist, from === '/' ? 'index.html' : from + '.html'), 'utf8')
  assert(page.includes('location.replace(' + JSON.stringify(to)), 'Missing redirect: ' + from)
}
const origin = 'https://docs.example'
let links = 0
for (const [route, body] of html) {
  for (const [, href] of body.matchAll(/<(?:a|img)\s[^>]*?(?:href|src)="([^"]+)"/g)) {
    const url = new URL(href, origin + route)
    if (url.origin !== origin) continue
    const path = aliases.get(url.pathname) || url.pathname
    const target = html.get(path)
    if (target && url.hash) {
      const id = decodeURIComponent(url.hash.slice(1))
      assert(target.includes('id="' + id + '"'), `Missing anchor: ${route} → ${href}`)
    } else {
      assert(target || existsSync(join(dist, path)), `Missing link: ${route} → ${href}`)
    }
    links++
  }
}
console.log(`${articles.size} articles, ${guides.size} guide pages, ${aliases.size} redirects, ${links} internal links checked.`)
