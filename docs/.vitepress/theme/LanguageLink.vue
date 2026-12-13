<script setup>
import { computed } from 'vue'
import { useRoute } from 'vitepress'
const route = useRoute()
const chinese = computed(() => route.path.startsWith('/cn/'))
const counterpart = computed(() => {
  if (route.path.startsWith('/cn/docs/')) return route.path.slice(3)
  if (route.path.startsWith('/docs/')) return '/cn' + route.path
  return chinese.value ? '/en/' : '/cn/'
})
</script>

<template>
  <a class="language-link" :href="counterpart" :lang="chinese ? 'en' : 'zh-CN'">
    <span class="vpi-languages" aria-hidden="true" />{{ chinese ? 'English' : '简体中文' }}
  </a>
</template>
