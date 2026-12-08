<script setup>
defineProps({ about: Object })
</script>

<template>
  <section class="section about" id="space">
    <div class="wrap about-grid">
      <div class="about-heading">
        <p class="kicker">A CORNER TO CALL YOURS</p>
        <h2>{{ about.title }}</h2>
      </div>
      <div class="about-copy">
        <p v-for="p in about.paragraphs" :key="p">{{ p }}</p>
        <ul class="points" aria-label="Café features">
          <li v-for="(point, i) in about.points" :key="point"><span aria-hidden="true">0{{ i + 1 }}</span>{{ point }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { background: var(--paper); }
.about-grid { display: grid; gap: 1.5rem 3rem; }
.kicker { color: var(--clay); font-size: 0.73rem; font-weight: 700; letter-spacing: 0.14em; margin-bottom: 0.85rem; }
.about-copy > p { max-width: 42rem; margin-bottom: 1rem; color: #45514b; }
.points { list-style: none; padding: 0; margin: 1.6rem 0 0; border-top: 1px solid #deddd4; }
.points li { display: flex; align-items: center; gap: 0.9rem; padding: 0.75rem 0; border-bottom: 1px solid #deddd4; font-weight: 500; }
.points span { color: var(--clay); font-family: var(--font-display); font-size: 0.95rem; }
@media (min-width: 800px) { .about-grid { grid-template-columns: 0.85fr 1.5fr; } }
</style>
