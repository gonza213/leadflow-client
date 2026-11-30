<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import BlogNav from '../components/blog/BlogNav.vue'
import BlogCard from '../components/blog/BlogCard.vue'
import BlogArt from '../components/blog/BlogArt.vue'
import BlogFooter from '../components/blog/BlogFooter.vue'
import { getPost, getPosts, getUi, blogLocale, formatDate, SITE, OG_IMAGE } from '../content/blog'
import { renderMarkdown } from '../content/blog/markdown.js'
import { ACCENTS } from '../content/blog/art.js'
import '../content/blog/blog.css'

const route = useRoute()
const router = useRouter()
const { locale } = useI18n({ useScope: 'global' })
const lang = computed(() => blogLocale(locale.value))
const ui = computed(() => getUi(lang.value))

const slug = computed(() => route.params.slug)
const post = computed(() => getPost(lang.value, slug.value))
const rendered = computed(() => (post.value ? renderMarkdown(post.value.content) : { html: '', toc: [] }))

// Primero los de la misma categoría, después el resto
const related = computed(() => {
  if (!post.value) return []
  const others = getPosts(lang.value).filter((p) => p.slug !== post.value.slug)
  return [...others.filter((p) => p.category === post.value.category), ...others.filter((p) => p.category !== post.value.category)].slice(0, 3)
})

// Barra de progreso de lectura + sección activa del índice
const progress = ref(0)
const activeId = ref('')
const bodyEl = ref(null)

const onScroll = () => {
  const el = bodyEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const total = el.offsetHeight - window.innerHeight * 0.6
  progress.value = Math.min(100, Math.max(0, (-rect.top / Math.max(total, 1)) * 100))
  let current = ''
  for (const h of el.querySelectorAll('h2[id]')) {
    if (h.getBoundingClientRect().top < 140) current = h.id
  }
  activeId.value = current
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(slug, () => nextTick(onScroll))

const goTo = (id) => {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' })
}

// Los enlaces internos del artículo navegan sin recargar la página
const onBodyClick = (e) => {
  const a = e.target.closest('a')
  const href = a?.getAttribute('href')
  if (href && href.startsWith('/') && !href.startsWith('//')) {
    e.preventDefault()
    router.push(href)
  }
}

const copied = ref(false)
const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(`${SITE}/blog/${slug.value}`)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  } catch {}
}

const url = computed(() => `${SITE}/blog/${slug.value}`)

useHead({
  htmlAttrs: { lang: () => lang.value },
  title: () => (post.value ? `${post.value.title} | LeadDistro Blog` : 'LeadDistro Blog'),
  meta: () => post.value ? [
    { name: 'description', content: post.value.description },
    { name: 'keywords', content: post.value.keywords || '' },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1' },
    { property: 'og:title', content: post.value.title },
    { property: 'og:description', content: post.value.description },
    { property: 'og:type', content: 'article' },
    { property: 'og:site_name', content: 'LeadDistro' },
    { property: 'og:url', content: url.value },
    { property: 'og:image', content: OG_IMAGE },
    { property: 'article:published_time', content: post.value.published },
    { property: 'article:modified_time', content: post.value.updated || post.value.published },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: post.value.title },
    { name: 'twitter:description', content: post.value.description },
    { name: 'twitter:image', content: OG_IMAGE }
  ] : [{ name: 'robots', content: 'noindex' }],
  link: () => post.value ? [{ rel: 'canonical', href: url.value }] : [],
  script: () => post.value ? [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.value.title,
        description: post.value.description,
        image: OG_IMAGE,
        url: url.value,
        mainEntityOfPage: url.value,
        inLanguage: lang.value,
        datePublished: post.value.published,
        dateModified: post.value.updated || post.value.published,
        keywords: post.value.keywords || undefined,
        author: { '@type': 'Organization', name: 'LeadDistro', url: SITE },
        publisher: {
          '@type': 'Organization',
          name: 'LeadDistro',
          url: SITE,
          logo: { '@type': 'ImageObject', url: `${SITE}/favicon-192.png` }
        }
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'LeadDistro', item: `${SITE}/landing` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: post.value.title, item: url.value }
        ]
      })
    }
  ] : []
})
</script>

<template>
  <div class="lb">
    <div class="lb-progress" :style="{ width: `${progress}%` }"></div>
    <BlogNav />

    <template v-if="post">
      <header class="lb-post-head lb-wrap">
        <nav class="lb-crumbs">
          <router-link to="/blog">← {{ ui.back }}</router-link>
          <span>/</span>
          <span class="lb-cat" :style="{ '--acc': ACCENTS[post.category] }">{{ ui.categories[post.category] }}</span>
        </nav>
        <h1 class="lb-post-title">{{ post.title }}</h1>
        <p class="lb-post-desc">{{ post.description }}</p>
        <div class="lb-post-meta">
          <span class="lb-author"><img src="/favicon-192.png" alt="" width="28" height="28" />{{ ui.by }}</span>
          <span class="lb-dot"></span>
          <span>{{ post.updated ? `${ui.updated} ` : '' }}{{ formatDate(post.updated || post.published, lang) }}</span>
          <span class="lb-dot"></span>
          <span>{{ post.minutes }} {{ ui.minRead }}</span>
          <button type="button" class="lb-share" @click="copyLink">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            {{ copied ? ui.copied : ui.share }}
          </button>
        </div>
        <BlogArt :post="post" size="banner" />
      </header>

      <div class="lb-wrap lb-post-layout">
        <article ref="bodyEl" class="lb-prose" @click="onBodyClick" v-html="rendered.html"></article>

        <aside class="lb-aside">
          <div class="lb-aside-sticky">
          <div v-if="rendered.toc.length > 1" class="lb-toc">
            <p class="lb-aside-label">{{ ui.toc }}</p>
            <a
              v-for="item in rendered.toc"
              :key="item.id"
              :href="`#${item.id}`"
              :class="{ on: activeId === item.id }"
              @click.prevent="goTo(item.id)"
            >{{ item.text }}</a>
          </div>
          <div class="lb-side-cta">
            <p class="lb-side-title">{{ ui.side.title }}</p>
            <p class="lb-side-desc">{{ ui.side.desc }}</p>
            <router-link to="/register" class="lb-btn lb-btn--sm lb-btn--block">{{ ui.side.button }} →</router-link>
          </div>
          </div>
        </aside>
      </div>

      <section class="lb-wrap lb-related">
        <h2 class="lb-section-label">{{ ui.related }}</h2>
        <div class="lb-grid">
          <BlogCard v-for="p in related" :key="p.slug" :post="p" :ui="ui" :lang="lang" />
        </div>
        <BlogFooter :ui="ui" />
      </section>
    </template>

    <div v-else class="lb-wrap lb-notfound">
      <h1>{{ ui.notFound }}</h1>
      <router-link to="/blog" class="lb-btn">{{ ui.notFoundBtn }}</router-link>
    </div>
  </div>
</template>
