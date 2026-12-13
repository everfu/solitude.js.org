<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import { versions, intro } from '../versions.mjs'

const { lang } = useData()
const cn = computed(() => lang.value === 'zh-CN')
const guide = id => (cn.value ? '/cn' : '') + '/docs/' + id + intro
</script>

<template>
  <main class="home">
    <section class="hero">
      <div class="hero-copy">
        <h1>Solitude<span class="accent">.</span><br><span class="hero-sub">{{ cn ? '博客主题文档' : 'Theme guides' }}</span></h1>
        <p>{{ cn ? '从第一篇文章到站点上线，查阅 Astro、Hugo 与 Hexo 三个版本的安装、写作和部署指南。' : 'From your first post to a published blog. Installation, writing and deployment guides for Astro, Hugo and Hexo.' }}</p>
        <div class="actions"><a class="primary" href="#start">{{ cn ? '选择版本' : 'Choose an edition' }} <span>↓</span></a><a class="secondary" href="#showcase">{{ cn ? '浏览主题实景' : 'Explore demos' }} <span>↗</span></a></div>
      </div>
      <div class="art" aria-hidden="true">
        <div class="orbit"></div><div class="shelf">
          <div class="book volume-3"><span>HEXO</span></div>
          <div class="book volume-2"><span>HUGO</span></div>
          <div class="book volume-1"><div class="cover"><small>SOLITUDE</small><img src="/logo.svg" alt=""><b>Theme Guides</b></div><span>ASTRO</span></div>
        </div>
      </div>
    </section>
    <section id="start" class="home-section">
      <h2>{{ cn ? '选择你的版本' : 'Choose your edition' }}</h2>
      <div class="card-grid">
        <article v-for="v in versions" :key="v.id" :class="['guide-card',v.id]">
          <a class="card-title" :href="guide(v.id)"><img :src="'/frameworks/'+v.id+'.svg'" alt=""><h3>{{ v.name }}</h3><span>↗</span></a>
          <p>{{ v.description[cn ? 0 : 1] }}</p>
          <div class="card-links"><a :href="guide(v.id)">{{ cn ? '阅读指南' : 'Guide' }} →</a><a :href="v.demo">{{ cn ? '演示' : 'Demo' }}</a><a :href="'https://github.com/everfu/'+v.repo">GitHub</a></div>
        </article>
      </div>
    </section>
    <section id="showcase" class="home-section">
      <h2>{{ cn ? '主题实景' : 'Theme showcase' }}</h2>
      <div class="card-grid">
        <article v-for="v in versions" :key="v.id" class="demo-card">
          <a :href="v.demo"><img loading="lazy" :src="'/showcase/'+v.id+'-home.webp'" :alt="v.name+' Solitude'"></a>
          <div><strong>{{ v.name }} Solitude</strong><a :href="v.demo+v.article">{{ cn ? '示例文章' : 'Sample post' }} ↗</a></div>
        </article>
      </div>
    </section>
    <footer id="sponsors"><strong>{{ cn ? '赞助 Solitude' : 'Sponsor Solitude' }}</strong>
      <div><a href="https://afdian.com/a/everfu">爱发电 ↗</a><a href="https://github.com/sponsors/everfu">GitHub Sponsors ↗</a><a href="https://ko-fi.com/everfu">Ko-fi ↗</a></div>
    </footer>
  </main>
</template>
