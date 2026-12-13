<script setup>
import { computed, ref } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({ edition: { type: String, required: true } })
const { lang } = useData()
const cn = lang.value === 'zh-CN'
const modes = cn
  ? { home: '首页', article: '文章', mobile: '手机' }
  : { home: 'Home', article: 'Post', mobile: 'Mobile' }
const active = ref('home')
const dialog = ref()
const src = computed(() => '/showcase/' + props.edition.toLowerCase() + '-' + active.value + '.webp')
const alt = computed(() => props.edition + ' Solitude · ' + modes[active.value])
</script>

<template>
  <figure>
    <div class="modes" role="group" :aria-label="edition + (cn ? ' 截图' : ' previews')">
      <button v-for="(label, mode) in modes" :key="mode"
        type="button" :aria-pressed="mode === active" @click="active = mode">{{ label }}</button>
      <button type="button" class="zoom" aria-haspopup="dialog" @click="dialog.showModal()">
        <span class="vpi-search" aria-hidden="true" />
        {{ cn ? '放大' : 'Zoom' }}
      </button>
    </div>
    <button type="button" class="frame" :class="{ mobile: active === 'mobile' }"
      :aria-label="(cn ? '放大 ' : 'Zoom ') + alt" aria-haspopup="dialog" @click="dialog.showModal()">
      <img :src="src" :alt="alt" loading="lazy">
    </button>
    <dialog ref="dialog" :aria-label="alt" @click.self="dialog.close()">
      <button type="button" class="close" :aria-label="cn ? '关闭' : 'Close'" @click="dialog.close()">
        <span aria-hidden="true">×</span>
      </button>
      <img :src="src" :alt="alt" loading="lazy">
    </dialog>
  </figure>
</template>

<style scoped>
figure { margin: 1rem 0; }
.modes {
  display: flex;
  border-bottom: 1px solid var(--vp-c-divider);
  margin-bottom: .75rem;
  gap: 1.25rem;
  color: var(--vp-c-text-2);
  font-size: .875rem;
  font-weight: 500;
}
.modes button { min-height: 2.75rem; border-bottom: 2px solid transparent; }
.modes button:hover, button[aria-pressed="true"] { color: var(--vp-c-brand-1); }
button[aria-pressed="true"] { border-color: currentColor; }
.zoom { margin-left: auto; display: flex; align-items: center; gap: .375rem; }
.frame {
  display: grid;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  cursor: zoom-in;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  border-radius: .625rem;
}
.frame img { width: 100%; height: 100%; min-height: 0; object-fit: contain; }
.mobile { height: clamp(28rem, 65vh, 38rem); aspect-ratio: auto; padding: .75rem; }
dialog {
  margin: auto;
  padding: 0;
  background: transparent;
  border: none;
  max-width: 96vw;
  max-height: 94dvh;
  border-radius: .625rem;
}
:global(html:has(dialog[open])) { overflow: hidden; }
dialog::backdrop { background: rgba(0,0,0,.74); }
dialog img { max-height: 94dvh; max-width: 96vw; object-fit: contain; }
.close {
  position: absolute;
  font-size: 1.5rem;
  top: .5rem;
  right: .5rem;
  display: grid;
  place-items: center;
  height: 2.5rem;
  width: 2.5rem;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  border-radius: 50%;
}
@media (max-width: 30rem) {
  .modes { gap: .875rem; }
  dialog img { max-width: none; max-height: 86dvh; }
  .close { position: fixed; top: .75rem; right: .75rem; }
}
</style>
