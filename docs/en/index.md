---
layout: home
markdownStyles: false
title: Solitude Docs
titleTemplate: false
search: false
hero:
  name: Solitude
  text: Blog Theme for Astro, Hugo and Hexo
  tagline: From your first post to a published blog
  image:
    light: /logo.svg
    dark: /logo-dark.svg
    alt: Solitude
  actions:
    - theme: brand
      text: Quickstart
      link: /en/guide/getting-started
    - theme: alt
      text: Editions
      link: /en/guide/what-is-solitude#choose-an-edition
    - theme: alt
      text: Showcase
      link: /en/resources
---

<script setup>
import EditionCards from '../.vitepress/theme/EditionCards.vue'
</script>

<EditionCards />
