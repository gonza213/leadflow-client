<script setup>
import { computed } from 'vue'

// Rudi, la mascota de LeadDistro: robot pixel-art animado (mismo estilo que la Oficina en Vivo).
// Poses: wave (saluda) · carry (lleva un lead) · cheer (festeja) · think (piensa) · price (muestra USD 49)
const props = defineProps({
  pose: { type: String, default: 'wave' }
})

const OUTLINE = '#141614'
const BODY = '#DFE2DA'
const SHADE = '#C6CAC1'
const DARK = '#4C534D'
const SCREEN = '#1F2320'
const LIME = '#C8F23A'

const bars = [
  { x: 25, h: 3, d: '0s' },
  { x: 28, h: 5, d: '0.2s' },
  { x: 31, h: 4, d: '0.4s' },
  { x: 34, h: 6, d: '0.6s' },
  { x: 37, h: 7, d: '0.8s' }
]

// "$49" en una fuente de 3x5 píxeles para la pantalla del pecho
const GLYPHS = {
  $: ['.##', '##.', '.#.', '.##', '##.'],
  4: ['#.#', '#.#', '###', '..#', '..#'],
  9: ['###', '#.#', '###', '..#', '###']
}
const pricePixels = computed(() => {
  const out = []
  ;['$', '4', '9'].forEach((ch, i) => {
    GLYPHS[ch].forEach((row, y) => {
      ;[...row].forEach((c, x) => { if (c === '#') out.push({ x: 27 + i * 4 + x, y: 42 + y }) })
    })
  })
  return out
})

const confetti = [
  { x: 6, c: '#C8F23A', d: '0s' }, { x: 14, c: '#F59E0B', d: '0.5s' }, { x: 22, c: '#38BDF8', d: '1.1s' },
  { x: 41, c: '#F472B6', d: '0.3s' }, { x: 50, c: '#C8F23A', d: '0.8s' }, { x: 58, c: '#F59E0B', d: '1.4s' }
]

const showBars = computed(() => ['wave', 'think', 'cheer'].includes(props.pose))
const showSparks = computed(() => ['wave', 'price'].includes(props.pose))
const waves = computed(() => ['wave', 'price'].includes(props.pose))
</script>

<template>
  <div class="rudi" :class="`pose-${pose}`" aria-hidden="true">
    <svg viewBox="0 0 64 64" class="rudi-svg" shape-rendering="crispEdges">
      <!-- Sombra -->
      <rect class="shadow" x="22" y="60" width="20" height="2" fill="#000" opacity="0.25" />

      <!-- Destellos -->
      <template v-if="showSparks">
        <g class="spark sp1" :fill="LIME"><rect x="6" y="14" width="5" height="1" /><rect x="8" y="12" width="1" height="5" /></g>
        <g class="spark sp2" :fill="LIME"><rect x="53" y="8" width="3" height="1" /><rect x="54" y="7" width="1" height="3" /></g>
        <g class="spark sp3" :fill="LIME"><rect x="3" y="40" width="5" height="1" /><rect x="5" y="38" width="1" height="5" /></g>
      </template>

      <!-- Confeti -->
      <g v-if="pose === 'cheer'">
        <rect v-for="c in confetti" :key="c.x" class="confetti" :style="{ animationDelay: c.d }" :x="c.x" y="0" width="2" height="2" :fill="c.c" />
      </g>

      <!-- Signo de pregunta -->
      <g v-if="pose === 'think'" class="question" :fill="LIME">
        <rect x="51" y="1" width="3" height="1" /><rect x="50" y="2" width="1" height="1" /><rect x="54" y="2" width="1" height="2" />
        <rect x="53" y="4" width="1" height="1" /><rect x="52" y="5" width="1" height="2" /><rect x="52" y="8" width="1" height="1" />
      </g>

      <g class="bot">
        <!-- Antena -->
        <rect x="31" y="6" width="2" height="5" :fill="OUTLINE" />
        <rect class="led" x="29" y="2" width="6" height="5" :fill="OUTLINE" />
        <rect class="led" x="30" y="3" width="4" height="3" :fill="LIME" />

        <!-- Cabeza -->
        <rect x="16" y="11" width="32" height="22" :fill="OUTLINE" />
        <rect x="17" y="12" width="30" height="20" :fill="BODY" />
        <rect x="42" y="13" width="5" height="19" :fill="SHADE" />
        <rect x="18" y="12" width="22" height="1" fill="#fff" opacity="0.6" />
        <rect x="13" y="17" width="4" height="10" :fill="OUTLINE" />
        <rect x="14" y="18" width="2" height="8" :fill="DARK" />
        <rect x="47" y="17" width="4" height="10" :fill="OUTLINE" />
        <rect x="48" y="18" width="2" height="8" :fill="DARK" />

        <!-- Visor y cara -->
        <rect x="20" y="15" width="24" height="13" :fill="OUTLINE" />
        <rect x="21" y="16" width="22" height="11" :fill="SCREEN" />
        <rect x="22" y="17" width="6" height="1" fill="#fff" opacity="0.15" />
        <g v-if="pose === 'cheer'" :fill="LIME">
          <rect x="25" y="21" width="1" height="2" /><rect x="26" y="20" width="2" height="1" /><rect x="28" y="21" width="1" height="2" />
          <rect x="35" y="21" width="1" height="2" /><rect x="36" y="20" width="2" height="1" /><rect x="38" y="21" width="1" height="2" />
        </g>
        <g v-else class="eyes" :class="{ 'look-up': pose === 'think' }">
          <rect x="25" y="19" width="4" height="4" :fill="LIME" />
          <rect x="35" y="19" width="4" height="4" :fill="LIME" />
          <rect x="25" y="19" width="1" height="1" fill="#fff" opacity="0.7" />
          <rect x="35" y="19" width="1" height="1" fill="#fff" opacity="0.7" />
        </g>
        <rect v-if="pose === 'think'" x="31" y="24" width="3" height="1" :fill="LIME" opacity="0.7" />
        <g v-else-if="pose === 'cheer'" :fill="LIME">
          <rect x="29" y="23" width="6" height="2" /><rect x="30" y="25" width="4" height="1" />
        </g>
        <g v-else :fill="LIME" opacity="0.7">
          <rect x="29" y="24" width="6" height="1" /><rect x="28" y="23" width="1" height="1" /><rect x="35" y="23" width="1" height="1" />
        </g>

        <!-- Cuello -->
        <rect x="28" y="33" width="8" height="3" :fill="DARK" />

        <!-- Brazo izquierdo -->
        <g v-if="pose === 'cheer'" class="arm-cheer-l">
          <rect x="10" y="36" width="9" height="5" :fill="OUTLINE" /><rect x="11" y="37" width="7" height="3" :fill="SHADE" />
          <rect x="5" y="25" width="7" height="15" :fill="OUTLINE" /><rect x="6" y="26" width="5" height="13" :fill="SHADE" />
          <rect x="5" y="21" width="7" height="5" :fill="OUTLINE" /><rect x="6" y="22" width="5" height="3" :fill="DARK" />
        </g>
        <g v-else-if="pose === 'carry'">
          <rect x="11" y="37" width="7" height="8" :fill="OUTLINE" /><rect x="12" y="38" width="5" height="6" :fill="SHADE" />
          <rect x="11" y="44" width="10" height="5" :fill="OUTLINE" /><rect x="12" y="45" width="8" height="3" :fill="SHADE" />
        </g>
        <g v-else>
          <rect x="11" y="37" width="7" height="11" :fill="OUTLINE" /><rect x="12" y="38" width="5" height="9" :fill="SHADE" />
          <rect x="11" y="47" width="7" height="4" :fill="OUTLINE" /><rect x="12" y="48" width="5" height="2" :fill="DARK" />
        </g>

        <!-- Brazo derecho -->
        <g v-if="pose === 'cheer'" class="arm-cheer-r">
          <rect x="45" y="36" width="9" height="5" :fill="OUTLINE" /><rect x="46" y="37" width="7" height="3" :fill="SHADE" />
          <rect x="52" y="25" width="7" height="15" :fill="OUTLINE" /><rect x="53" y="26" width="5" height="13" :fill="SHADE" />
          <rect x="52" y="21" width="7" height="5" :fill="OUTLINE" /><rect x="53" y="22" width="5" height="3" :fill="DARK" />
        </g>
        <g v-else-if="pose === 'carry'">
          <rect x="46" y="37" width="7" height="8" :fill="OUTLINE" /><rect x="47" y="38" width="5" height="6" :fill="SHADE" />
          <rect x="43" y="44" width="10" height="5" :fill="OUTLINE" /><rect x="44" y="45" width="8" height="3" :fill="SHADE" />
        </g>
        <g v-else-if="pose === 'think'">
          <rect x="46" y="30" width="7" height="11" :fill="OUTLINE" /><rect x="47" y="31" width="5" height="9" :fill="SHADE" />
          <rect x="40" y="28" width="8" height="5" :fill="OUTLINE" /><rect x="41" y="29" width="6" height="3" :fill="DARK" />
        </g>
        <template v-else>
          <g :class="{ 'arm-down': waves }">
            <rect x="46" y="37" width="7" height="11" :fill="OUTLINE" /><rect x="47" y="38" width="5" height="9" :fill="SHADE" />
            <rect x="46" y="47" width="7" height="4" :fill="OUTLINE" /><rect x="47" y="48" width="5" height="2" :fill="DARK" />
          </g>
          <g v-if="waves" class="arm-up">
            <rect x="45" y="36" width="9" height="5" :fill="OUTLINE" /><rect x="46" y="37" width="7" height="3" :fill="SHADE" />
            <rect x="52" y="25" width="7" height="15" :fill="OUTLINE" /><rect x="53" y="26" width="5" height="13" :fill="SHADE" />
            <g class="hand">
              <rect x="52" y="21" width="7" height="5" :fill="OUTLINE" /><rect x="53" y="22" width="5" height="3" :fill="DARK" />
            </g>
          </g>
        </template>

        <!-- Cuerpo -->
        <rect x="18" y="35" width="28" height="19" :fill="OUTLINE" />
        <rect x="19" y="36" width="26" height="17" :fill="BODY" />
        <rect x="40" y="37" width="5" height="16" :fill="SHADE" />
        <rect x="19" y="36" width="20" height="1" fill="#fff" opacity="0.6" />

        <!-- Pantalla del pecho -->
        <rect x="23" y="39" width="18" height="11" :fill="OUTLINE" />
        <rect x="24" y="40" width="16" height="9" :fill="SCREEN" />
        <template v-if="showBars">
          <rect
            v-for="b in bars"
            :key="b.x"
            class="bar"
            :style="{ animationDelay: b.d }"
            :x="b.x"
            :y="48 - b.h"
            width="2"
            :height="b.h"
            :fill="LIME"
          />
        </template>
        <g v-else-if="pose === 'price'" class="price" :fill="LIME">
          <rect v-for="(p, i) in pricePixels" :key="i" :x="p.x" :y="p.y" width="1" height="1" />
        </g>

        <!-- Tarjeta de lead que lleva en las manos -->
        <g v-if="pose === 'carry'" class="card">
          <rect x="20" y="39" width="24" height="15" :fill="OUTLINE" />
          <rect x="21" y="40" width="22" height="13" fill="#F6F7F3" />
          <rect x="21" y="40" width="22" height="3" :fill="LIME" />
          <rect x="23" y="45" width="5" height="5" :fill="DARK" />
          <rect x="24" y="46" width="3" height="2" :fill="SHADE" />
          <rect x="30" y="45" width="10" height="1" :fill="SHADE" />
          <rect x="30" y="48" width="7" height="1" :fill="SHADE" />
          <rect x="19" y="44" width="4" height="5" :fill="DARK" />
          <rect x="41" y="44" width="4" height="5" :fill="DARK" />
        </g>

        <!-- Pies y propulsores -->
        <rect x="23" y="54" width="6" height="3" :fill="OUTLINE" />
        <rect x="35" y="54" width="6" height="3" :fill="OUTLINE" />
        <rect x="24" y="54" width="4" height="2" :fill="DARK" />
        <rect x="36" y="54" width="4" height="2" :fill="DARK" />
        <g class="flame">
          <rect x="25" y="57" width="2" height="2" :fill="LIME" />
          <rect x="37" y="57" width="2" height="2" :fill="LIME" />
          <rect x="25" y="59" width="2" height="1" fill="#F59E0B" />
          <rect x="37" y="59" width="2" height="1" fill="#F59E0B" />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.rudi { width: 100%; height: 100%; image-rendering: pixelated; }
.rudi-svg { width: 100%; height: 100%; overflow: visible; display: block; }

/* Flota con propulsores */
.bot { animation: hover 1.6s steps(2) infinite; }
.shadow { animation: shadow 1.6s steps(2) infinite; transform-box: fill-box; transform-origin: center; }
@keyframes hover { 50% { transform: translateY(-2px); } }
@keyframes shadow { 50% { transform: scaleX(0.8); opacity: 0.15; } }
.pose-cheer .bot { animation: jump 0.8s steps(2) infinite; }
@keyframes jump { 50% { transform: translateY(-4px); } }

.flame { animation: flame 0.24s steps(1) infinite; }
@keyframes flame { 50% { transform: translateY(-1px); opacity: 0.6; } }

.led { animation: led 1.2s steps(1) infinite; }
@keyframes led { 50% { opacity: 0.35; } }

/* Ojos */
.eyes { animation: blink 4s infinite; transform-origin: 32px 21px; transform-box: view-box; }
.eyes.look-up { animation: none; transform: translate(1px, -1px); }
@keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.15); } }

/* Saludo */
.arm-down { animation: armDown 5s steps(1) infinite; }
.arm-up { animation: armUp 5s steps(1) infinite; }
.hand { animation: wave 0.3s steps(1) infinite; }
@keyframes armDown { 0% { opacity: 1; } 60% { opacity: 0; } 90% { opacity: 1; } }
@keyframes armUp { 0% { opacity: 0; } 60% { opacity: 1; } 90% { opacity: 0; } }
@keyframes wave { 50% { transform: translateX(1px); } }

/* Festejo: brazos alternados + confeti */
.arm-cheer-l { animation: armL 0.4s steps(1) infinite; }
.arm-cheer-r { animation: armL 0.4s 0.2s steps(1) infinite; }
@keyframes armL { 50% { transform: translateY(-1px); } }
.confetti { animation: confetti 1.8s linear infinite; opacity: 0; }
@keyframes confetti {
  0% { transform: translateY(-2px); opacity: 0; }
  15% { opacity: 1; }
  100% { transform: translateY(40px); opacity: 0; }
}

/* Piensa */
.question { animation: question 1.4s steps(2) infinite; }
@keyframes question { 50% { transform: translateY(-1px); opacity: 0.6; } }

/* Lleva la tarjeta */
.card { animation: card 0.8s steps(2) infinite; }
@keyframes card { 50% { transform: translateY(1px); } }

/* Pantalla del pecho */
.bar { transform-box: fill-box; transform-origin: bottom; animation: bar 1.6s steps(4) infinite; }
@keyframes bar { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
.price { animation: price 2s steps(1) infinite; }
@keyframes price { 85% { opacity: 0.4; } }

/* Destellos */
.spark { animation: twinkle 2.4s steps(1) infinite; }
.sp2 { animation-delay: 0.8s; }
.sp3 { animation-delay: 1.6s; }
@keyframes twinkle { 0%, 100% { opacity: 0; } 20%, 50% { opacity: 1; } 70% { opacity: 0.4; } }

@media (prefers-reduced-motion: reduce) {
  .rudi, .rudi * { animation: none !important; }
  .arm-up, .confetti { opacity: 0; }
}
</style>
