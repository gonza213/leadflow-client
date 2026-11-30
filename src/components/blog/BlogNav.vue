<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { blogLocale, getUi } from '../../content/blog'

// Misma barra que la landing: logo blanco, links con fondo al pasar, idioma con bandera y botón lima
const { locale, t } = useI18n({ useScope: 'global' })
const current = computed(() => blogLocale(locale.value))
const ui = computed(() => getUi(current.value))

const languages = [
  { code: 'es', label: 'Español', flag: 'https://flagcdn.com/w40/es.png' },
  { code: 'pt-BR', label: 'Português', flag: 'https://flagcdn.com/w40/br.png' },
  { code: 'en', label: 'English', flag: 'https://flagcdn.com/w40/us.png' }
]
const currentLang = computed(() => languages.find((l) => l.code === current.value) || languages[2])
const showLang = ref(false)

const setLang = (l) => {
  locale.value = l
  try { localStorage.setItem('user-locale', l) } catch {}
  if (typeof document !== 'undefined') document.documentElement.lang = l
  showLang.value = false
}

const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 20 }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll() })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="lb-nav" :class="{ 'lb-nav--scrolled': scrolled }">
    <div class="lb-nav-in">
      <a href="/landing" class="lb-nav-logo"><img src="/logo_leaddistro.png" alt="LeadDistro" /></a>
      <nav class="lb-nav-links">
        <a href="/landing#features" class="lb-nav-link">{{ t('nav.features') }}</a>
        <a href="/landing#how" class="lb-nav-link">{{ t('nav.howItWorks') }}</a>
        <a href="/landing#pricing" class="lb-nav-link">{{ t('nav.pricing') }}</a>
        <a href="/landing#faq" class="lb-nav-link">{{ t('nav.faq') }}</a>
        <router-link to="/blog" class="lb-nav-link">{{ t('nav.blog') }}</router-link>
      </nav>
      <div class="lb-nav-right">
        <router-link to="/login" class="lb-nav-btn">{{ t('nav.login') }} →</router-link>
        <div class="lb-lang">
          <button type="button" class="lb-lang-toggle" :aria-label="ui.nav.language" :aria-expanded="showLang" @click="showLang = !showLang">
            <img :src="currentLang.flag" :alt="currentLang.code" />
            <span>{{ currentLang.code === 'pt-BR' ? 'PT-BR' : currentLang.code.toUpperCase() }}</span>
            <svg :class="{ open: showLang }" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9l-7 7-7-7"/></svg>
          </button>
          <div v-if="showLang" class="lb-lang-overlay" @click="showLang = false"></div>
          <div v-if="showLang" class="lb-lang-menu">
            <button
              v-for="l in languages"
              :key="l.code"
              type="button"
              :class="{ on: current === l.code }"
              @click="setLang(l.code)"
            >
              <img :src="l.flag" :alt="l.code" />
              <span>{{ l.label }}</span>
              <svg v-if="current === l.code" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
