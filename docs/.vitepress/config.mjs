import { defineConfig } from 'vitepress'
import { versions, intro } from './versions.mjs'
import { sidebar } from './catalog.mjs'
import { aliases, emitStaticFiles } from './static.mjs'

const origin = new URL(process.env.SITE_URL || 'https://solitude.js.org').origin
function navigation(cn) {
  const home = cn ? '/cn/' : '/en/'
  return [
    { text: cn ? '文档指南' : 'Guides', items: versions.map(({ id, name }) => ({ text: name, link: (cn ? '/cn' : '') + '/docs/' + id + intro })) },
    { text: cn ? '主题实景' : 'Showcase', link: home + '#showcase' },
    { text: cn ? '赞助' : 'Sponsor', link: home + '#sponsors' },
    { component: 'LanguageLink' }
  ]
}
const edit = 'https://github.com/everfu/solitude.js.org/edit/main/docs/:path'
export default defineConfig({
  title: 'Solitude', description: 'Solitude 博客主题的 Astro、Hugo 与 Hexo 使用指南。',
  cleanUrls: true,
  sitemap: { hostname: origin },
  head: [['link', { rel: 'icon', href: '/favicon.ico' }], ['meta', { property: 'og:image', content: origin + '/showcase/astro-home.webp' }]],
  locales: {
    root: { label: '', lang: 'en', description: 'Guides for the Astro, Hugo and Hexo editions of Solitude.', themeConfig: { nav: navigation(false), logoLink: '/en/' } },
    cn: { label: '', lang: 'zh-CN', themeConfig: {
      nav: navigation(true), logoLink: '/cn/', outline: { label: '本页目录', level: [2,3] },
      sidebarMenuLabel: '文档目录', returnToTopLabel: '返回顶部', darkModeSwitchLabel: '外观',
      docFooter: { prev: '上一篇', next: '下一篇' }, editLink: { pattern: edit, text: '在 GitHub 上编辑此页' }
    } }
  },
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg' }, sidebar, outline: [2,3],
    editLink: { pattern: edit }, socialLinks: [{ icon: 'github', link: 'https://github.com/everfu/solitude.js.org' }],
    search: { provider: 'local', options: {
      _render(source, env, md) {
        const html = md.render(source, env)
        if (env.frontmatter?.search === false) return ''
        const edition = versions.find(({ id }) => env.relativePath.includes('docs/' + id + '/'))
        return edition ? html.replace(/(<h1\b[^>]*>)/, '$1' + edition.name + ' · ') : html
      },
      miniSearch: { options: { tokenize: (text) => Array.from(new Intl.Segmenter('zh', { granularity: 'word' }).segment(text), item => item.isWordLike ? item.segment : '').filter(Boolean) } },
      locales: { cn: { translations: { button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' }, modal: { displayDetails: '显示详情', resetButtonTitle: '清除', backButtonTitle: '关闭', noResultsText: '未找到相关文档', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } }
    } }
  },
  vite: { plugins: [{ name: 'legacy-doc-links', configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = new URL(req.url, 'http://localhost')
      const target = aliases.get(url.pathname.replace(/\/$/, '') || '/')
      if (!target) return next()
      res.writeHead(302, { Location: target + url.search }).end()
    })
  } }] },
  buildEnd: site => emitStaticFiles(site.outDir, origin)
})
