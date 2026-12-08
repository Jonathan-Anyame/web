<script setup>
defineProps({ title: String, items: Array })
</script>

<template>
  <section class="section gallery" id="gallery">
    <div class="wrap">
      <p class="kicker">TAKE A LOOK AROUND</p>
      <h2>{{ title }}</h2>
      <div class="grid">
        <figure v-for="item in items" :key="item.caption">
          <img :src="item.src" :alt="item.alt" width="600" height="400" />
          <figcaption><span>{{ item.caption }}</span><span aria-hidden="true">↗</span></figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery { background: #eeece4; }
.kicker { color: var(--clay); font-size: 0.73rem; font-weight: 700; letter-spacing: 0.14em; margin-bottom: 0.75rem; }
.grid { display: grid; gap: 1.25rem; margin-top: 1.6rem; }
figure { margin: 0; overflow: hidden; border-radius: 0.85rem; background: var(--paper); }
img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; transition: transform 250ms ease; }
figure:hover img { transform: scale(1.025); }
figcaption { display: flex; justify-content: space-between; align-items: center; padding: 0.85rem 1rem; font-weight: 600; }
figcaption span:last-child { color: var(--clay); }
@media (min-width: 700px) { .grid { grid-template-columns: repeat(3, 1fr); } }
@media (prefers-reduced-motion: reduce) { img { transition: none; } }
</style>
