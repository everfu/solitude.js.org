<script setup>
import DefaultTheme from 'vitepress/theme'
import { computed } from 'vue'
import { useData } from 'vitepress'
import { versions, intro } from '../versions.mjs'
const { page, lang } = useData()
const version = computed(() => versions.find(({ id }) => page.value.relativePath.includes('docs/' + id + '/')))
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <a v-if="version" class="edition-link" :href="(lang === 'zh-CN' ? '/cn' : '') + '/docs/' + version.id + intro">
        <img :src="'/frameworks/' + version.id + '.svg'" alt="">
        {{ version.name }} {{ lang === 'zh-CN' ? '指南' : 'guide' }}
      </a>
    </template>
  </DefaultTheme.Layout>
</template>
