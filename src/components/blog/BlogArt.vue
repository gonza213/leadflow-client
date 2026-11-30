<script setup>
import { computed } from 'vue'
import { ACCENTS, iconSvg } from '../../content/blog/art.js'

const props = defineProps({
  post: { type: Object, required: true },
  size: { type: String, default: 'card' } // card | featured | banner
})
const accent = computed(() => ACCENTS[props.post.category] || ACCENTS.agencies)
const icon = computed(() => iconSvg(props.post.icon, props.size === 'card' ? 30 : 40))
</script>

<template>
  <div class="lb-art" :class="`lb-art--${size}`" :style="{ '--acc': accent }" aria-hidden="true">
    <div class="lb-art-grid"></div>
    <div class="lb-art-orb"></div>
    <div class="lb-art-icon" v-html="icon"></div>
  </div>
</template>
