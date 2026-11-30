<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { BLOG_LOCALES, blogLocale, getUi } from '../../content/blog'

const { locale } = useI18n({ useScope: 'global' })
const current = computed(() => blogLocale(locale.value))
const ui = computed(() => getUi(current.value))
const labels = { en: 'EN', es: 'ES', 'pt-BR': 'PT' }

const setLang = (l) => {
  locale.value = l
  try { localStorage.setItem('user-locale', l) } catch {}
  if (typeof document !== 'undefined') document.documentElement.lang = l
}
</script>

<template>
  <header class="lb-nav">
    <div class="lb-nav-in">
      <a href="/landing" class="lb-nav-logo"><img src="/logo_leaddistro.png" alt="LeadDistro" width="150" height="40" /></a>
      <nav class="lb-nav-links">
        <a href="/landing" class="lb-nav-link">{{ ui.nav.product }}</a>
        <router-link to="/blog" class="lb-nav-link lb-nav-link--on">Blog</router-link>
      </nav>
      <div class="lb-nav-right">
        <div class="lb-lang" role="group" :aria-label="ui.nav.language">
          <button
            v-for="l in BLOG_LOCALES"
            :key="l"
            type="button"
            :class="{ on: current === l }"
            :aria-pressed="current === l"
            @click="setLang(l)"
          >{{ labels[l] }}</button>
        </div>
        <router-link to="/register" class="lb-btn lb-btn--sm">{{ ui.nav.start }}</router-link>
      </div>
    </div>
  </header>
</template>
