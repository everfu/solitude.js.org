import { defineConfig } from 'vitepress'
import { groupIconMdPlugin, groupIconVitePlugin, localIconLoader } from 'vitepress-plugin-group-icons'
import { versions, intro } from './versions.mjs'
import { articles, sidebar } from './catalog.mjs'
import { aliases, emitStaticFiles } from './static.mjs'

const origin = new URL(process.env.SITE_URL || 'https://solitude.js.org').origin
function navigation(cn) {
  const guide = cn ? '/cn/guide/' : '/en/guide/'
  return [
    { text: cn ? '指南' : 'Guide', link: guide + 'what-is-solitude', activeMatch: '^' + guide + '(what-is-solitude|getting-started)' },
    { text: cn ? '参考' : 'Reference', link: guide + 'reference', activeMatch: '/reference(/|$)' },
    { text: cn ? '主题实景' : 'Showcase', link: cn ? '/cn/resources' : '/en/resources' },
    { text: cn ? '主题版本' : 'Editions', items: [
      { text: 'Astro', link: page => page.frontmatter.editions?.astro ?? '/docs/astro' },
      { text: 'Hugo', link: page => page.frontmatter.editions?.hugo ?? '/docs/hugo' },
      { text: 'Hexo', link: page => page.frontmatter.editions?.hexo ?? '/docs/hexo' }
    ] }
  ]
}
const edit = 'https://github.com/everfu/solitude.js.org/edit/main/docs/:path'
export default defineConfig({
  title: 'Solitude', description: 'Solitude 博客主题的 Astro、Hugo 与 Hexo 使用指南。',
  cleanUrls: true,
  transformPageData(page) {
    const base = page.relativePath.startsWith('cn/') ? '/cn/docs/' : '/docs/'
    const topic = page.relativePath.match(/^(?:cn\/)?docs\/[^/]+(\/.+)\.md$/)?.[1] ?? intro
    page.frontmatter.editions = Object.fromEntries(versions.map(({ id }) => {
      const target = base + id + topic
      return [id, articles.has(target) ? target : base + id + intro]
    }))
  },
  markdown: { config: md => md.use(groupIconMdPlugin) },
  sitemap: { hostname: origin },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/img/solitude/icon-16.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/img/solitude/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/img/solitude/logo-tile.svg' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/img/solitude/icon-180.png' }],
    ['link', { rel: 'mask-icon', href: '/img/solitude/mask.svg', color: '#333653' }],
    ['link', { rel: 'manifest', href: '/manifest.json' }],
    ['meta', { property: 'og:image', content: origin + '/img/solitude/icon-512.png' }],
    ['meta', { property: 'og:image:alt', content: 'Solitude' }]
  ],
  locales: {
    root: { label: 'English', link: '/en/', lang: 'en', description: 'Guides for the Astro, Hugo and Hexo editions of Solitude.', themeConfig: { nav: navigation(false), footer: {
      message: 'Released under the GPL-3.0 license.',
      copyright: '<a id="sponsors" href="/en/resources#sponsors">Sponsor Solitude</a>'
    }, logoLink: '/en/' } },
    cn: { label: '简体中文', link: '/cn/', lang: 'zh-CN', themeConfig: {
      nav: navigation(true), footer: {
        message: '基于 GPL-3.0 许可发布',
        copyright: '<a id="sponsors" href="/cn/resources#sponsors">赞助 Solitude</a>'
      }, logoLink: '/cn/', outline: { label: '本页目录', level: [2,3] },
      sidebarMenuLabel: '文档目录', returnToTopLabel: '返回顶部', darkModeSwitchLabel: '外观',
      docFooter: { prev: '上一篇', next: '下一篇' }, editLink: { pattern: edit, text: '在 GitHub 上编辑此页' }
    } }
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg' }, sidebar, outline: [2,3],
    i18nRouting: (_data, route, targetLocale) => {
      const path = route.path.replace(/^\/(cn|en)(?=\/|$)/, '') || '/'
      if (path.startsWith('/docs/')) return (targetLocale === 'cn' ? '/cn' : '') + path + route.query
      return (targetLocale === 'cn' ? '/cn' : '/en') + path + route.query + route.hash
    },
    editLink: { pattern: edit }, socialLinks: [{ icon: 'github', link: 'https://github.com/everfu/solitude.js.org' }],
    search: { provider: 'local', options: {
      _render(source, env, md) {
        const html = md.render(source, env)
        if (env.frontmatter?.search === false) return ''
        const edition = versions.find(({ id }) => env.relativePath.includes('docs/' + id + '/'))
        return edition && !env.relativePath.endsWith('/introduction.md') ? html.replace(/(<h1\b[^>]*>)/, '$1' + edition.name + ' · ') : html
      },
      miniSearch: { options: { tokenize: (text) => Array.from(new Intl.Segmenter('zh', { granularity: 'word' }).segment(text), item => item.isWordLike ? item.segment : '').filter(Boolean) } },
      locales: { cn: { translations: { button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' }, modal: { displayDetails: '显示详情', resetButtonTitle: '清除', backButtonTitle: '关闭', noResultsText: '未找到相关文档', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } }
    } }
  },
  vite: { plugins: [groupIconVitePlugin({
    customIcon: Object.fromEntries(versions.map(({ id }) => [
      id, localIconLoader(import.meta.url, '../public/frameworks/' + id + '.svg')
    ]))
  }), { name: 'legacy-doc-links', configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost')
      const target = aliases.get(url.pathname.replace(/\/$/, '') || '/')
      if (!target) return next()
      res.writeHead(302, { Location: target + url.search }).end()
    })
  } }] },
  buildEnd: site => emitStaticFiles(site.outDir, origin)
})
