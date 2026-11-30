<script setup>
// Robot pixel-art animado (mismo estilo que los personajes de la Oficina en Vivo).
// Flota con propulsores, parpadea, saluda y en el pecho muestra barras que suben como un reporte.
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
</script>

<template>
  <div class="pixel-robot" aria-hidden="true">
    <svg viewBox="0 0 64 64" class="w-full h-full" shape-rendering="crispEdges">
      <!-- Sombra en el piso -->
      <rect class="shadow" x="22" y="60" width="20" height="2" fill="#000" opacity="0.25" />

      <!-- Destellos alrededor -->
      <g class="spark sp1" :fill="LIME">
        <rect x="6" y="14" width="5" height="1" /><rect x="8" y="12" width="1" height="5" />
      </g>
      <g class="spark sp2" :fill="LIME">
        <rect x="53" y="8" width="3" height="1" /><rect x="54" y="7" width="1" height="3" />
      </g>
      <g class="spark sp3" :fill="LIME">
        <rect x="3" y="40" width="5" height="1" /><rect x="5" y="38" width="1" height="5" />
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
        <!-- Tornillos / orejas -->
        <rect x="13" y="17" width="4" height="10" :fill="OUTLINE" />
        <rect x="14" y="18" width="2" height="8" :fill="DARK" />
        <rect x="47" y="17" width="4" height="10" :fill="OUTLINE" />
        <rect x="48" y="18" width="2" height="8" :fill="DARK" />

        <!-- Visor -->
        <rect x="20" y="15" width="24" height="13" :fill="OUTLINE" />
        <rect x="21" y="16" width="22" height="11" :fill="SCREEN" />
        <rect x="22" y="17" width="6" height="1" fill="#fff" opacity="0.15" />
        <g class="eyes">
          <rect x="25" y="19" width="4" height="4" :fill="LIME" />
          <rect x="35" y="19" width="4" height="4" :fill="LIME" />
          <rect x="25" y="19" width="1" height="1" fill="#fff" opacity="0.7" />
          <rect x="35" y="19" width="1" height="1" fill="#fff" opacity="0.7" />
        </g>
        <rect x="29" y="24" width="6" height="1" :fill="LIME" opacity="0.7" />
        <rect x="28" y="23" width="1" height="1" :fill="LIME" opacity="0.7" />
        <rect x="35" y="23" width="1" height="1" :fill="LIME" opacity="0.7" />

        <!-- Cuello -->
        <rect x="28" y="33" width="8" height="3" :fill="DARK" />

        <!-- Brazo izquierdo -->
        <rect x="11" y="37" width="7" height="11" :fill="OUTLINE" />
        <rect x="12" y="38" width="5" height="9" :fill="SHADE" />
        <rect x="11" y="47" width="7" height="4" :fill="OUTLINE" />
        <rect x="12" y="48" width="5" height="2" :fill="DARK" />

        <!-- Brazo derecho: abajo / saludando -->
        <g class="arm-down">
          <rect x="46" y="37" width="7" height="11" :fill="OUTLINE" />
          <rect x="47" y="38" width="5" height="9" :fill="SHADE" />
          <rect x="46" y="47" width="7" height="4" :fill="OUTLINE" />
          <rect x="47" y="48" width="5" height="2" :fill="DARK" />
        </g>
        <g class="arm-up">
          <rect x="45" y="36" width="9" height="5" :fill="OUTLINE" />
          <rect x="46" y="37" width="7" height="3" :fill="SHADE" />
          <rect x="52" y="25" width="7" height="15" :fill="OUTLINE" />
          <rect x="53" y="26" width="5" height="13" :fill="SHADE" />
          <g class="hand">
            <rect x="52" y="21" width="7" height="5" :fill="OUTLINE" />
            <rect x="53" y="22" width="5" height="3" :fill="DARK" />
          </g>
        </g>

        <!-- Cuerpo -->
        <rect x="18" y="35" width="28" height="19" :fill="OUTLINE" />
        <rect x="19" y="36" width="26" height="17" :fill="BODY" />
        <rect x="40" y="37" width="5" height="16" :fill="SHADE" />
        <rect x="19" y="36" width="20" height="1" fill="#fff" opacity="0.6" />

        <!-- Pantalla del pecho con barras -->
        <rect x="23" y="39" width="18" height="11" :fill="OUTLINE" />
        <rect x="24" y="40" width="16" height="9" :fill="SCREEN" />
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
.pixel-robot { width: 100%; height: 100%; image-rendering: pixelated; }
.pixel-robot svg { overflow: visible; }

/* Flota arriba y abajo; la sombra se achica cuando sube */
.bot { animation: hover 1.6s steps(2) infinite; }
.shadow { animation: shadow 1.6s steps(2) infinite; transform-box: fill-box; transform-origin: center; }
@keyframes hover { 50% { transform: translateY(-2px); } }
@keyframes shadow { 50% { transform: scaleX(0.8); opacity: 0.15; } }

/* Propulsores */
.flame { animation: flame 0.24s steps(1) infinite; }
@keyframes flame { 50% { transform: translateY(-1px); opacity: 0.6; } }

/* LED de la antena */
.led { animation: led 1.2s steps(1) infinite; }
@keyframes led { 50% { opacity: 0.35; } }

/* Parpadeo */
.eyes { animation: blink 4s infinite; transform-origin: 32px 21px; transform-box: view-box; }
@keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.15); } }

/* Saludo: el brazo derecho sube un rato y la mano se mueve */
.arm-down { animation: armDown 5s steps(1) infinite; }
.arm-up { animation: armUp 5s steps(1) infinite; }
.hand { animation: wave 0.3s steps(1) infinite; }
@keyframes armDown { 0% { opacity: 1; } 60% { opacity: 0; } 90% { opacity: 1; } }
@keyframes armUp { 0% { opacity: 0; } 60% { opacity: 1; } 90% { opacity: 0; } }
@keyframes wave { 50% { transform: translateX(1px); } }

/* Barras del reporte */
.bar { transform-box: fill-box; transform-origin: bottom; animation: bar 1.6s steps(4) infinite; }
@keyframes bar { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }

/* Destellos */
.spark { animation: twinkle 2.4s steps(1) infinite; }
.sp2 { animation-delay: 0.8s; }
.sp3 { animation-delay: 1.6s; }
@keyframes twinkle { 0%, 100% { opacity: 0; } 20%, 50% { opacity: 1; } 70% { opacity: 0.4; } }

@media (prefers-reduced-motion: reduce) {
  .pixel-robot, .pixel-robot * { animation: none !important; }
  .arm-up { opacity: 0; }
}
</style>
