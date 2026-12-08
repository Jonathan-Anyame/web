<script setup>
defineProps({ name: String })
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#top" :aria-label="`${name}, back to top`">
      <span class="brand-mark" aria-hidden="true">cc</span>
      <span>{{ name }}</span>
    </a>
    <nav aria-label="Page sections">
      <a href="#space">The space</a>
      <a href="#drinks">Drinks</a>
      <a href="#gallery">Gallery</a>
      <a class="nav-visit" href="#visit">Plan a visit <span aria-hidden="true">↗</span></a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding: 0.85rem max(var(--gutter), calc((100vw - var(--max)) / 2));
  background: var(--board-deep);
  color: var(--chalk);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-display);
  font-size: 1.12rem;
  color: var(--chalk);
  text-decoration: none;
  white-space: nowrap;
}
.brand-mark {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid rgba(242, 239, 232, 0.55);
  border-radius: 50%;
  color: var(--gold);
  font-size: 0.95rem;
  font-style: italic;
}
nav {
  display: flex;
  align-items: center;
  gap: clamp(0.85rem, 2.5vw, 2rem);
  overflow-x: auto;
  scrollbar-width: none;
}
nav::-webkit-scrollbar { display: none; }
nav a {
  color: rgba(242, 239, 232, 0.83);
  text-decoration: none;
  white-space: nowrap;
  font-size: 0.9rem;
}
nav a:hover { color: var(--gold); }
nav .nav-visit {
  padding: 0.55rem 0.9rem;
  border: 1px solid rgba(242, 239, 232, 0.45);
  border-radius: 999px;
  color: var(--chalk);
}
.nav-visit span { color: var(--gold); margin-left: 0.2rem; }
@media (max-width: 620px) {
  .site-header { align-items: flex-start; flex-direction: column; }
  nav { width: 100%; padding-bottom: 0.15rem; }
}
</style>
