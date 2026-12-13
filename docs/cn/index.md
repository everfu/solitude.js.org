---
layout: home
markdownStyles: false
title: Solitude Docs
titleTemplate: false
search: false
hero:
  name: Solitude
  text: 适用于 Astro、Hugo 和 Hexo 的博客主题
  tagline: 选择博客框架，写下并发布第一篇文章
  image:
    light: /logo.svg
    dark: /logo-dark.svg
    alt: Solitude
  actions:
    - theme: brand
      text: 快速开始
      link: /cn/guide/getting-started
    - theme: alt
      text: 选择版本
      link: /cn/guide/what-is-solitude#choose-an-edition
    - theme: alt
      text: 主题实景
      link: /cn/resources
---

<script setup>
import EditionCards from '../.vitepress/theme/EditionCards.vue'
</script>

<EditionCards />
