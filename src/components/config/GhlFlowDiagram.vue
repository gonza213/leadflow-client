<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

// Ejemplo visual de los workflows de GoHighLevel que conectan con LeadDistro.
// Los nombres de los nodos quedan en inglés porque así aparecen en GoHighLevel.
const props = defineProps({
  webhookUrl: { type: String, required: true },
  stageWebhookUrl: { type: String, required: true }
})

const { t } = useI18n()
const d = (k) => t(`integrations.diagram.${k}`)

const copied = ref('')
const copy = (key, text) => {
  navigator.clipboard.writeText(text)
  copied.value = key
  setTimeout(() => { if (copied.value === key) copied.value = '' }, 2000)
}

const ICONS = {
  bolt: 'M13 10V3L4 14h7v7l9-11h-7z',
  webhook: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  tag: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z',
  split: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
  user: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  bell: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  stage: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2'
}

const workflows = computed(() => [
  {
    id: 1,
    name: d('wf1.name'),
    desc: d('wf1.desc'),
    nodes: [
      { kind: 'trigger', icon: 'bolt', title: 'Contact Created', sub: d('wf1.trigger') },
      { kind: 'action', icon: 'webhook', title: 'Custom Webhook · POST', sub: d('wf1.webhook'), ld: 'out', copyKey: 'wf1', url: props.webhookUrl },
      { kind: 'action', icon: 'tag', title: 'Add Tag', sub: d('wf1.tag') }
    ]
  },
  {
    id: 2,
    name: d('wf2.name'),
    desc: d('wf2.desc'),
    nodes: [
      { kind: 'trigger', icon: 'webhook', title: 'Inbound Webhook', sub: d('wf2.trigger'), ld: 'in' },
      { kind: 'condition', icon: 'split', title: 'If / Else', sub: d('wf2.ifelse'), branches: [d('wf2.sellerA'), d('wf2.sellerB')] },
      { kind: 'action', icon: 'bell', title: 'Send Internal Notification', sub: d('wf2.notify') }
    ]
  },
  {
    id: 3,
    name: d('wf3.name'),
    desc: d('wf3.desc'),
    optional: true,
    nodes: [
      { kind: 'trigger', icon: 'stage', title: 'Pipeline Stage Changed', sub: d('wf3.trigger') },
      { kind: 'action', icon: 'webhook', title: 'Custom Webhook · POST', sub: d('wf3.webhook'), ld: 'out', copyKey: 'wf3', url: props.stageWebhookUrl }
    ]
  }
])

const kindClass = {
  trigger: 'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
  action: 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300',
  condition: 'bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300'
}
</script>

<template>
  <section class="card">
    <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-base font-bold text-gray-900 dark:text-white">{{ d('title') }}</h2>
          <span class="rounded-full border border-primary-300 bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-800 dark:border-primary-400/40 dark:bg-primary-400/10 dark:text-primary-200">GoHighLevel</span>
        </div>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ d('desc') }}</p>
      </div>
      <!-- Leyenda -->
      <div class="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
        <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-amber-400"></span>{{ d('kinds.trigger') }}</span>
        <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-gray-400"></span>{{ d('kinds.action') }}</span>
        <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-violet-400"></span>{{ d('kinds.condition') }}</span>
        <span class="inline-flex items-center gap-1.5"><span class="h-2.5 w-2.5 rounded-sm bg-primary-300"></span>LeadDistro</span>
      </div>
    </div>

    <!-- Recorrido del lead -->
    <div class="mb-5 flex flex-wrap items-center justify-center gap-2 rounded-xl bg-gray-50 dark:bg-white/5 px-3 py-3 text-xs font-semibold">
      <span class="rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-gray-700 dark:text-gray-200">{{ d('path.p1') }}</span>
      <span class="text-gray-400">→</span>
      <span class="rounded-lg bg-primary-300 px-2.5 py-1.5 text-gray-950">{{ d('path.p2') }}</span>
      <span class="text-gray-400">→</span>
      <span class="rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-gray-700 dark:text-gray-200">{{ d('path.p3') }}</span>
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <div
        v-for="wf in workflows"
        :key="wf.id"
        class="rounded-2xl border border-gray-200 dark:border-gray-700 p-4"
        :class="wf.optional ? 'border-dashed' : ''"
        style="background-image: radial-gradient(rgba(127,127,127,0.18) 1px, transparent 1px); background-size: 16px 16px;"
      >
        <!-- Encabezado del workflow -->
        <div class="mb-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-md bg-gray-900 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white dark:bg-white dark:text-gray-900">Workflow {{ wf.id }}</span>
            <span v-if="wf.optional" class="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300">{{ t('integrations.optional') }}</span>
          </div>
          <h3 class="mt-2 text-sm font-bold text-gray-900 dark:text-white">{{ wf.name }}</h3>
          <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{{ wf.desc }}</p>
        </div>

        <!-- Nodos -->
        <div class="flex flex-col items-center">
          <template v-for="(node, i) in wf.nodes" :key="i">
            <!-- Conector -->
            <div v-if="i > 0" class="flex flex-col items-center" aria-hidden="true">
              <span class="h-4 w-px bg-gray-300 dark:bg-gray-600"></span>
              <span class="flex h-5 w-5 items-center justify-center rounded-full border border-gray-300 bg-white text-[11px] leading-none text-gray-400 dark:border-gray-600 dark:bg-gray-900">+</span>
              <span class="h-4 w-px bg-gray-300 dark:bg-gray-600"></span>
            </div>

            <!-- Entrada desde LeadDistro -->
            <div v-if="node.ld === 'in'" class="mb-2 flex flex-col items-center" aria-hidden="true">
              <span class="rounded-full bg-primary-300 px-2.5 py-0.5 text-[11px] font-bold text-gray-950">LeadDistro ↓</span>
              <span class="h-3 w-px border-l border-dashed border-primary-400"></span>
            </div>

            <div
              class="w-full rounded-xl border bg-white p-3 shadow-sm dark:bg-gray-900"
              :class="[
                node.kind === 'trigger' ? 'border-dashed border-amber-300 dark:border-amber-400/50' : 'border-gray-200 dark:border-gray-700',
                node.ld ? 'ring-2 ring-primary-300/70 dark:ring-primary-300/40' : ''
              ]"
            >
              <div class="flex items-start gap-3">
                <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg" :class="kindClass[node.kind]">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="ICONS[node.icon]" /></svg>
                </span>
                <div class="min-w-0 flex-1">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">{{ d(`kinds.${node.kind}`) }}</div>
                  <div class="text-sm font-semibold text-gray-900 dark:text-white">{{ node.title }}</div>
                  <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{{ node.sub }}</p>
                  <button
                    v-if="node.url"
                    type="button"
                    @click="copy(node.copyKey, node.url)"
                    class="mt-2 inline-flex items-center gap-1 rounded-md bg-primary-50 px-2 py-1 text-[11px] font-semibold text-primary-800 hover:bg-primary-100 dark:bg-primary-400/10 dark:text-primary-200 dark:hover:bg-primary-400/20"
                  >
                    <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    {{ copied === node.copyKey ? t('common.copied') : d('copyUrl') }}
                  </button>
                </div>
              </div>

              <!-- Ramas del If / Else -->
              <div v-if="node.branches" class="mt-3 grid grid-cols-3 gap-2">
                <div v-for="b in node.branches" :key="b" class="rounded-lg border border-gray-200 bg-gray-50 p-2 dark:border-gray-700 dark:bg-white/5">
                  <div class="flex items-center gap-1 text-[11px] font-semibold text-gray-700 dark:text-gray-200">
                    <svg class="h-3 w-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="ICONS.user" /></svg>
                    Assign To User
                  </div>
                  <div class="mt-0.5 truncate text-[11px] text-gray-500 dark:text-gray-400">{{ b }}</div>
                </div>
                <div class="flex items-center justify-center rounded-lg border border-dashed border-gray-300 p-2 text-[11px] text-gray-400 dark:border-gray-600">{{ d('wf2.more') }}</div>
              </div>
            </div>

            <!-- Salida hacia LeadDistro -->
            <div v-if="node.ld === 'out'" class="mt-2 flex flex-col items-center" aria-hidden="true">
              <span class="h-3 w-px border-l border-dashed border-primary-400"></span>
              <span class="rounded-full bg-primary-300 px-2.5 py-0.5 text-[11px] font-bold text-gray-950">↓ LeadDistro</span>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Notas -->
    <ul class="mt-5 space-y-1.5 text-xs text-gray-500 dark:text-gray-400">
      <li v-for="n in 3" :key="n" class="flex gap-2">
        <span class="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-gray-400"></span>
        <span>{{ d(`notes.n${n}`) }}</span>
      </li>
    </ul>
  </section>
</template>
