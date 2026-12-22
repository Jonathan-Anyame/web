<script setup>
defineProps({ room: { type: Number, default: 1 } })
</script>
<template>
  <svg class="room-art" viewBox="0 0 300 150" aria-hidden="true">
    <g :class="'illustration-' + room" stroke-linejoin="round" stroke-linecap="round">
      <path class="art-grid" d="M0 121h300M0 139h300M32 150l54-43m3 43 37-43m20 43 18-43m31 43-2-43m49 43-21-43m60 43-40-43"/>
      <ellipse cx="151" cy="123" rx="91" ry="12" class="art-shadow"/>
      <path d="M65 103l84 25 88-26-84-23Z" class="art-floor"/>
      <path d="M65 103v7l84 26 88-27v-7l-88 26Z" class="art-edge"/>
      <path d="M65 103V48l84 24v56Z" class="art-wall"/>
      <path d="M65 48l84-24 88 25-88 23Z" class="art-top"/>
      <path d="M149 72l88-23v53l-88 26Z" class="art-wall2"/>
      <path d="M76 60l59 17v28L76 88Z" class="art-window"/>
      <path d="M95 65v28m21-22v28" class="art-line"/>
      <path v-if="room === 2" d="M165 86l55-15v23l-55 16Z" class="art-shelf"/>
      <g v-else>
        <path d="M161 84l61-17v5l-61 18Zm0 15 61-17v5l-61 18Z" class="art-shelf"/>
        <path d="M169 82v-8l5-2v9m4-2V68l6-2v12m5-2V65l6-2v12m11-3V61l5-2v12" class="art-books"/>
      </g>
      <g>
        <path d="M101 105l-3 13 6 2 5-13m35 5v15l7 2 3-16m25-9 1 15 6-2 1-16" class="art-leg"/>
        <path d="M93 100l54 16 43-13-55-15Z" class="art-desk"/>
        <path d="M93 100v5l54 16 43-13v-5l-43 13Z" class="art-edge"/>
        <path d="M115 99l17 5 14-4-17-5Z" class="art-paper"/>
        <path d="M157 104l9-3 2-7-10 3Z" class="art-window"/>
        <path d="M111 112l-2 11 12 4 5-11Z" class="art-chair"/>
      </g>
      <g v-if="room !== 2">
        <path d="M75 101l3 10 9 3 4-10Z" class="art-edge"/>
        <path d="M83 105V87m0 11q-11-2-11-11 10 1 11 11m0-5q1-10 10-13 1 9-10 13" class="art-plant"/>
      </g>
      <path v-else d="M200 106l12-4 1-9-12 4Z" class="art-chair"/>
    </g>
  </svg>
</template>
