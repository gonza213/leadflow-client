<script setup>
import { computed, ref } from 'vue'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import BlogNav from '../components/blog/BlogNav.vue'
import BlogCard from '../components/blog/BlogCard.vue'
import BlogArt from '../components/blog/BlogArt.vue'
import BlogFooter from '../components/blog/BlogFooter.vue'
import { getPosts, getUi, blogLocale, formatDate, SITE, OG_IMAGE } from '../content/blog'
import { ACCENTS } from '../content/blog/art.js'
import '../content/blog/blog.css'

const { locale } = useI18n({ useScope: 'global' })
const lang = computed(() => blogLocale(locale.value))
const ui = computed(() => getUi(lang.value))
const posts = computed(() => getPosts(lang.value))

const category = ref('all')
const query = ref('')
const normalize = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

const categories = computed(() => ['all', ...new Set(posts.value.map((p) => p.category))])
const countFor = (c) => (c === 'all' ? posts.value.length : posts.value.filter((p) => p.category === c).length)
const featured = computed(() => posts.value.find((p) => p.featured) || posts.value[0])
const filtering = computed(() => category.value !== 'all' || query.value.trim() !== '')

const list = computed(() => {
  const term = normalize(query.value.trim())
  return posts.value.filter((p) => {
    if (!filtering.value && p.slug === featured.value?.slug) return false
    if (category.value !== 'all' && p.category !== category.value) return false
    if (!term) return true
    return normalize(`${p.title} ${p.description} ${p.keywords || ''}`).includes(term)
  })
})

useHead({
  htmlAttrs: { lang: () => lang.value },
  title: () => ui.value.seoTitle,
  meta: [
    { name: 'description', content: () => ui.value.seoDescription },
    { name: 'robots', content: 'index, follow, max-image-preview:large' },
    { property: 'og:title', content: () => ui.value.seoTitle },
    { property: 'og:description', content: () => ui.value.seoDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'LeadDistro' },
    { property: 'og:url', content: `${SITE}/blog` },
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' }
  ],
  link: [{ rel: 'canonical', href: `${SITE}/blog` }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'LeadDistro Blog',
        description: ui.value.seoDescription,
        url: `${SITE}/blog`,
        inLanguage: lang.value,
        publisher: { '@type': 'Organization', name: 'LeadDistro', url: SITE },
        blogPost: posts.value.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: `${SITE}/blog/${p.slug}`,
          datePublished: p.published,
          dateModified: p.updated || p.published
        }))
      })
    }
  ]
})
</script>

<template>
  <div class="lb">
    <BlogNav />

    <section class="lb-hero">
      <div class="lb-hero-bg"></div>
      <div class="lb-wrap">
        <span class="lb-eyebrow">{{ ui.eyebrow }}</span>
        <h1 class="lb-hero-title">{{ ui.title }} <span class="lb-accent">{{ ui.titleAccent }}</span></h1>
        <p class="lb-hero-sub">{{ ui.subtitle }}</p>

        <label class="lb-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input v-model="query" type="search" :placeholder="ui.search" :aria-label="ui.search" />
        </label>

        <div class="lb-chips" role="tablist">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            role="tab"
            class="lb-chip"
            :class="{ on: category === c }"
            :aria-selected="category === c"
            :style="c !== 'all' ? { '--acc': ACCENTS[c] } : null"
            @click="category = c"
          >
            <span v-if="c !== 'all'" class="lb-chip-dot"></span>
            {{ c === 'all' ? ui.all : ui.categories[c] }}
            <span class="lb-chip-count">{{ countFor(c) }}</span>
          </button>
        </div>
      </div>
    </section>

    <main class="lb-wrap lb-main">
      <router-link v-if="!filtering && featured" :to="`/blog/${featured.slug}`" class="lb-featured">
        <BlogArt :post="featured" size="featured" />
        <div class="lb-featured-body">
          <div class="lb-featured-tags">
            <span class="lb-badge">{{ ui.featured }}</span>
            <span class="lb-cat" :style="{ '--acc': ACCENTS[featured.category] }">{{ ui.categories[featured.category] }}</span>
          </div>
          <h2 class="lb-featured-title">{{ featured.title }}</h2>
          <p class="lb-featured-desc">{{ featured.description }}</p>
          <div class="lb-meta">
            <span>{{ formatDate(featured.updated || featured.published, lang) }}</span>
            <span class="lb-dot"></span>
            <span>{{ featured.minutes }} {{ ui.minRead }}</span>
          </div>
          <span class="lb-more">{{ ui.readMore }} →</span>
        </div>
      </router-link>

      <h2 class="lb-section-label">{{ filtering ? ui.results : ui.latest }}</h2>

      <div v-if="list.length" class="lb-grid">
        <BlogCard v-for="post in list" :key="post.slug" :post="post" :ui="ui" :lang="lang" />
      </div>
      <p v-else class="lb-empty">{{ ui.noResults }}</p>

      <BlogFooter :ui="ui" />
    </main>
  </div>
</template>
