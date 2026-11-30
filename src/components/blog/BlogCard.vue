<script setup>
import BlogArt from './BlogArt.vue'
import { formatDate } from '../../content/blog'
import { ACCENTS } from '../../content/blog/art.js'

defineProps({
  post: { type: Object, required: true },
  ui: { type: Object, required: true },
  lang: { type: String, required: true }
})
</script>

<template>
  <router-link :to="`/blog/${post.slug}`" class="lb-card">
    <BlogArt :post="post" />
    <div class="lb-card-body">
      <span class="lb-cat" :style="{ '--acc': ACCENTS[post.category] }">{{ ui.categories[post.category] }}</span>
      <h3 class="lb-card-title">{{ post.title }}</h3>
      <p class="lb-card-desc">{{ post.description }}</p>
      <div class="lb-meta">
        <span>{{ formatDate(post.updated || post.published, lang) }}</span>
        <span class="lb-dot"></span>
        <span>{{ post.minutes }} {{ ui.minRead }}</span>
      </div>
    </div>
  </router-link>
</template>
