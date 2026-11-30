<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../../stores/auth'
import { supportChatApi } from '../../services/api'
import Rudi from './Rudi.vue'

// Chat de soporte con IA: botón flotante con Rudi en el panel.
// La IA contesta en el idioma en que le escriben (lo resuelve el servidor).
const { t, locale } = useI18n()
const authStore = useAuthStore()

const STORAGE_KEY = 'rudi-chat'
const open = ref(false)
const input = ref('')
const sending = ref(false)
const error = ref('')
const listEl = ref(null)
const inputEl = ref(null)

// Conversación guardada en la pestaña (se pierde al cerrar el navegador)
const load = () => {
  try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '[]') } catch { return [] }
}
const messages = ref(typeof window !== 'undefined' ? load() : [])
watch(messages, (v) => {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(v.slice(-30))) } catch {}
}, { deep: true })

const firstName = computed(() => (authStore.user?.name || '').split(' ')[0])
const suggestions = computed(() => [t('rudiChat.s1'), t('rudiChat.s2'), t('rudiChat.s3')])

const scrollDown = async () => {
  await nextTick()
  if (listEl.value) listEl.value.scrollTop = listEl.value.scrollHeight
}

const toggle = async () => {
  open.value = !open.value
  if (open.value) {
    await scrollDown()
    inputEl.value?.focus()
  }
}

const send = async (text) => {
  const content = (text ?? input.value).trim()
  if (!content || sending.value) return
  error.value = ''
  input.value = ''
  messages.value.push({ role: 'user', content })
  sending.value = true
  scrollDown()
  try {
    const history = messages.value.slice(-12).map(({ role, content }) => ({ role, content }))
    const { data } = await supportChatApi.send(history, locale.value)
    messages.value.push({ role: 'assistant', content: data.data.reply })
  } catch (e) {
    error.value = e?.response?.status === 429 ? t('rudiChat.limit') : t('rudiChat.error')
  } finally {
    sending.value = false
    scrollDown()
    nextTick(() => inputEl.value?.focus())
  }
}

const onKey = (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    send()
  }
}

const clear = () => {
  messages.value = []
  error.value = ''
}

// Markdown mínimo de las respuestas: escapa HTML, **negrita**, `código`, listas y saltos de línea
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const render = (text) => {
  const lines = esc(text).split('\n')
  let html = ''
  let list = null
  for (const raw of lines) {
    const line = raw.trim()
    const m = line.match(/^([-*]|\d+\.)\s+(.*)$/)
    if (m) {
      const type = /\d/.test(m[1]) ? 'ol' : 'ul'
      if (list !== type) { if (list) html += `</${list}>`; html += `<${type}>`; list = type }
      html += `<li>${m[2]}</li>`
      continue
    }
    if (list) { html += `</${list}>`; list = null }
    if (line) html += `<p>${line}</p>`
  }
  if (list) html += `</${list}>`
  return html
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
}
</script>

<template>
  <div class="rudi-chat">
    <!-- Panel -->
    <transition name="rc-pop">
      <section
        v-if="open"
        class="rc-panel fixed bottom-24 right-4 sm:right-6 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
        role="dialog"
        :aria-label="t('rudiChat.title')"
      >
        <!-- Encabezado -->
        <header class="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-700 dark:bg-gray-800">
          <div class="h-10 w-10 flex-shrink-0 rounded-xl bg-gray-900 p-0.5"><Rudi :pose="sending ? 'think' : 'wave'" /></div>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-bold text-gray-900 dark:text-white">{{ t('rudiChat.title') }}</div>
            <div class="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <span class="h-1.5 w-1.5 rounded-full bg-primary-400"></span>{{ t('rudiChat.subtitle') }}
            </div>
          </div>
          <button v-if="messages.length" type="button" @click="clear" class="rounded-lg px-2 py-1 text-xs font-medium text-gray-500 hover:bg-gray-200 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">{{ t('rudiChat.clear') }}</button>
          <button type="button" @click="toggle" class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-200 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white" :aria-label="t('rudiChat.close')">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </header>

        <!-- Mensajes -->
        <div ref="listEl" class="rc-list flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
          <div class="rc-bubble rc-bot bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100">
            <p>{{ firstName ? t('rudiChat.greetingName', { name: firstName }) : t('rudiChat.greeting') }}</p>
          </div>
          <div v-if="!messages.length" class="flex flex-wrap gap-2 pl-1">
            <button
              v-for="s in suggestions"
              :key="s"
              type="button"
              @click="send(s)"
              class="rounded-full border border-primary-300 bg-primary-50 px-3 py-1.5 text-left text-xs font-medium text-primary-800 hover:bg-primary-100 dark:border-primary-400/40 dark:bg-primary-400/10 dark:text-primary-200 dark:hover:bg-primary-400/20"
            >{{ s }}</button>
          </div>

          <template v-for="(m, i) in messages" :key="i">
            <div v-if="m.role === 'user'" class="rc-bubble rc-user">{{ m.content }}</div>
            <div v-else class="rc-bubble rc-bot bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100" v-html="render(m.content)"></div>
          </template>

          <div v-if="sending" class="rc-bubble rc-bot bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100 rc-typing" :aria-label="t('rudiChat.thinking')">
            <span></span><span></span><span></span>
          </div>
          <p v-if="error" role="alert" class="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-900/20 dark:text-red-300">{{ error }}</p>
        </div>

        <!-- Entrada -->
        <form class="border-t border-gray-200 p-3 dark:border-gray-700" @submit.prevent="send()">
          <div class="flex items-end gap-2">
            <textarea
              ref="inputEl"
              v-model="input"
              rows="1"
              maxlength="1500"
              @keydown="onKey"
              :placeholder="t('rudiChat.placeholder')"
              class="input max-h-28 min-h-[40px] flex-1 resize-none py-2 text-sm"
            ></textarea>
            <button type="submit" :disabled="sending || !input.trim()" class="btn btn-primary flex h-10 w-10 flex-shrink-0 items-center justify-center !p-0 disabled:opacity-40" :aria-label="t('rudiChat.send')">
              <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
          <div class="mt-2 flex items-center justify-between gap-2 text-[11px] text-gray-400 dark:text-gray-500">
            <span>{{ t('rudiChat.disclaimer') }}</span>
            <router-link to="/support" @click="open = false" class="whitespace-nowrap font-semibold text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">{{ t('rudiChat.ticket') }} →</router-link>
          </div>
        </form>
      </section>
    </transition>

    <!-- Botón flotante -->
    <button
      type="button"
      @click="toggle"
      class="rc-fab fixed bottom-4 right-4 sm:right-6 z-50 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-gray-900 bg-gray-900 shadow-lg transition-transform hover:-translate-y-0.5 dark:border-primary-300/60"
      :aria-label="open ? t('rudiChat.close') : t('rudiChat.open')"
      :aria-expanded="open"
    >
      <div class="h-14 w-14"><Rudi :pose="open ? 'think' : 'wave'" /></div>
      <span v-if="!open && !messages.length" class="rc-badge" aria-hidden="true">?</span>
    </button>
  </div>
</template>

<style scoped>
.rc-panel { height: min(560px, calc(100vh - 8rem)); }
.rc-fab { box-shadow: 0 10px 30px -10px rgba(101, 163, 13, 0.6), 4px 4px 0 rgba(200, 242, 58, 0.5); }
.rc-badge {
  position: absolute; top: -6px; right: -6px; width: 20px; height: 20px; border-radius: 6px;
  background: #C8F23A; color: #0E110F; font-size: 12px; font-weight: 800;
  display: flex; align-items: center; justify-content: center; animation: rcBadge 1.6s steps(2) infinite;
}
@keyframes rcBadge { 50% { transform: translateY(-2px); } }

.rc-bubble { max-width: 88%; padding: 9px 12px; border-radius: 14px; font-size: 0.875rem; line-height: 1.5; word-wrap: break-word; }
.rc-user { margin-left: auto; background: #C8F23A; color: #0E110F; border-bottom-right-radius: 4px; white-space: pre-wrap; }
.rc-bot { border-bottom-left-radius: 4px; }
.rc-bot :deep(p) { margin: 0; }
.rc-bot :deep(p + p), .rc-bot :deep(ul), .rc-bot :deep(ol) { margin-top: 6px; }
.rc-bot :deep(ul), .rc-bot :deep(ol) { padding-left: 18px; }
.rc-bot :deep(ul) { list-style: disc; }
.rc-bot :deep(ol) { list-style: decimal; }
.rc-bot :deep(li + li) { margin-top: 2px; }
.rc-bot :deep(strong) { font-weight: 700; }
.rc-bot :deep(code) { font-family: ui-monospace, monospace; font-size: 0.8em; background: rgba(127,127,127,0.15); padding: 1px 4px; border-radius: 4px; }

.rc-typing { display: inline-flex; gap: 4px; padding: 12px 14px; }
.rc-typing span { width: 6px; height: 6px; background: #84CC16; animation: rcDot 1s steps(2) infinite; }
.rc-typing span:nth-child(2) { animation-delay: 0.2s; }
.rc-typing span:nth-child(3) { animation-delay: 0.4s; }
@keyframes rcDot { 50% { transform: translateY(-3px); opacity: 0.5; } }

.rc-pop-enter-active, .rc-pop-leave-active { transition: opacity 0.18s, transform 0.18s; }
.rc-pop-enter-from, .rc-pop-leave-to { opacity: 0; transform: translateY(10px) scale(0.98); }

@media (prefers-reduced-motion: reduce) {
  .rc-badge, .rc-typing span { animation: none; }
}
</style>
