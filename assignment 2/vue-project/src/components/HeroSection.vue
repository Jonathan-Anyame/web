<script setup>
defineProps({ cafe: Object })
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-inner">
      <div class="hero-text">
        <p class="eyebrow"><span aria-hidden="true">✳</span> YOUR LITTLE PAUSE ON CAMPUS</p>
        <h1>{{ cafe.name }}<span class="period">.</span></h1>
        <p class="headline">{{ cafe.headline }}</p>
        <p class="welcome">{{ cafe.welcome }}</p>
        <div class="hero-actions">
          <a class="button" href="#visit">Find your way here <span aria-hidden="true">↗</span></a>
          <a class="text-link" href="#drinks">Explore the menu <span aria-hidden="true">↓</span></a>
        </div>
        <p class="hero-note"><span class="status-dot" aria-hidden="true"></span> A good place to slow down, any day of the week.</p>
      </div>
      <div class="hero-art">
        <span class="art-ring" aria-hidden="true"></span>
        <img class="hero-img" :src="cafe.heroImage" :alt="cafe.heroAlt" width="600" height="600" />
        <span class="art-caption">Brewed for your break</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  background: var(--board);
  color: var(--chalk);
  padding: 3.5rem var(--gutter) 4.5rem;
}
.hero::after {
  position: absolute;
  content: '';
  width: 25rem;
  height: 25rem;
  border: 1px solid rgba(242, 239, 232, 0.08);
  border-radius: 50%;
  right: -12rem;
  bottom: -15rem;
}
.hero-inner {
  position: relative;
  z-index: 1;
  max-width: var(--max);
  margin: 0 auto;
  display: grid;
  gap: 2.5rem;
  align-items: center;
}
.eyebrow {
  color: var(--gold);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  margin-bottom: 1.35rem;
}
.eyebrow span { margin-right: 0.4rem; }
h1 {
  font-size: clamp(3.2rem, 10vw, 6.3rem);
  letter-spacing: -0.055em;
  line-height: 0.96;
  color: var(--chalk);
}
.period { color: var(--gold); }
.headline {
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 3.5vw, 2rem);
  margin: 1.3rem 0 1rem;
  color: var(--gold);
}
.welcome {
  max-width: 34rem;
  font-size: 1.05rem;
  color: rgba(242, 239, 232, 0.83);
  margin-bottom: 1.8rem;
}
.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem 1.5rem; }
.button { display: inline-flex; align-items: center; gap: 0.8rem; }
.button span { font-size: 1.15rem; }
.text-link { color: var(--chalk); text-decoration-color: rgba(242, 239, 232, 0.45); text-underline-offset: 0.25rem; }
.text-link span { color: var(--gold); margin-left: 0.25rem; }
.hero-note { margin-top: 2.5rem; font-size: 0.86rem; color: rgba(242, 239, 232, 0.65); }
.status-dot { display: inline-block; width: 0.48rem; height: 0.48rem; background: var(--gold); border-radius: 50%; margin-right: 0.45rem; }
.hero-art { position: relative; width: min(100%, 27rem); margin: 0 auto; }
.hero-img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 48% 48% 1.2rem 1.2rem;
  border: 1px solid rgba(242, 239, 232, 0.24);
}
.art-ring { position: absolute; z-index: 0; inset: -0.8rem 0.8rem 0.8rem -0.8rem; border: 1px solid rgba(233, 182, 75, 0.6); border-radius: 48% 48% 1.5rem 1.5rem; }
.art-caption { position: absolute; z-index: 2; right: -0.6rem; bottom: 1.4rem; padding: 0.55rem 0.85rem; background: var(--gold); color: var(--ink); border-radius: 999px; font-family: var(--font-display); font-size: 0.9rem; transform: rotate(-4deg); }
@media (min-width: 800px) {
  .hero { padding-block: 5.5rem 6rem; }
  .hero-inner { grid-template-columns: 1.1fr 0.9fr; gap: 4rem; }
}
@media (max-width: 420px) { .hero-art { width: calc(100% - 0.8rem); } }
</style>
