<script setup>
import { useData } from 'vitepress'
import { versions, intro } from '../versions.mjs'

const { lang } = useData()
const cn = lang.value === 'zh-CN'
const base = cn ? '/cn/docs/' : '/docs/'
const descriptions = cn ? {
  astro: '从完整模板起步，用 MDX 组件写作。',
  hugo: '用 Git 管理主题，用短代码丰富文章。',
  hexo: '为现有博客换主题，保留插件和文章。'
} : {
  astro: 'Start with a complete blog template and write with Markdown and MDX.',
  hugo: 'Manage your theme with Git and add interactive shortcodes to posts.',
  hexo: 'Keep your existing blog, plugins and tags when you install the theme.'
}
const paths = [
  ['getting-started/installation', cn ? '安装' : 'Install'],
  ['configuration/site', cn ? '配置' : 'Configure'],
  ['content-writing/front-matter', cn ? '写作' : 'Write'],
  ['deployment/hosting', cn ? '部署' : 'Deploy']
]
</script>

<template>
  <section id="start" :aria-label="cn ? '版本指南' : 'Edition guides'">
    <div id="showcase">
      <article v-for="{ id, name } in versions" :key="id">
        <a class="intro" :href="base + id + intro">
          <img class="cover" :src="'/showcase/' + id + '-home.webp'" width="1440" height="900" alt="">
          <h2>
            <img :src="'/frameworks/' + id + '.svg'" width="24" height="24" alt="">
            {{ name }} {{ cn ? '指南' : 'guide' }}
            <span class="vpi-arrow-right" aria-hidden="true" />
          </h2>
          <p>{{ descriptions[id] }}</p>
        </a>
        <nav :aria-label="name">
          <a v-for="[path, label] in paths" :key="path" :href="base + id + '/' + path">{{ label }}</a>
        </nav>
      </article>
    </div>
  </section>
</template>

<style scoped>
#start {
  max-width: 80rem;
  margin: auto;
  padding-inline: 1.5rem;
}
#showcase {
  display: grid;
  gap: 1rem;
}
article {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-bg-soft);
  background: var(--vp-c-bg-soft);
  border-radius: .75rem;
  transition: border-color .25s;
}
article:focus-within, article:hover { border-color: var(--vp-c-brand-1); }
.intro { flex: 1; padding: 1rem 1rem 0; }
.cover { width: 100%; height: auto; border-radius: .4rem; }
h2 {
  display: flex;
  align-items: center;
  gap: .625rem;
  margin: 1.25rem .5rem .5rem;
  font-size: 1.125rem;
  font-weight: 600;
}
.vpi-arrow-right { margin-left: auto; color: var(--vp-c-text-2); }
p { margin: 0 .5rem; font-size: .875rem; line-height: 1.5rem; color: var(--vp-c-text-2); }
nav {
  display: flex;
  justify-content: space-between;
  gap: .5rem;
  margin: .875rem 1.5rem .375rem;
  border-top: 1px solid var(--vp-c-divider);
}
nav a { font-size: .875rem; font-weight: 500; line-height: 2.875rem; color: var(--vp-c-brand-1); }
nav a:hover { text-decoration: underline; }
.intro:hover h2, .intro:hover span { color: var(--vp-c-brand-1); }
@media (min-width: 40rem) {
  #start { padding-inline: 3rem; }
  #showcase { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 40rem) and (max-width: 59.99rem) {
  .intro { padding: .625rem .625rem 0; }
  h2 { margin-inline: 0; font-size: 1rem; }
  p { margin-inline: 0; }
  nav { margin-inline: .625rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
  nav a { line-height: 2.5rem; }
}
@media (min-width: 60rem) {
  #start { padding-inline: 4rem; }
}
</style>
