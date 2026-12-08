<script setup>
defineProps({ title: String, note: String, drinks: Array })
</script>

<template>
  <section class="section menu" id="drinks">
    <div class="wrap">
      <p class="kicker">A LITTLE SOMETHING TO SIP</p>
      <div class="menu-heading"><h2>{{ title }}</h2><p class="note">{{ note }}</p></div>
      <div class="drink-list">
        <article v-for="(drink, i) in drinks" :key="drink.name" class="drink">
          <div class="drink-image"><img :src="drink.image" :alt="`${drink.name} illustration`" width="400" height="300" /><span>0{{ i + 1 }}</span></div>
          <div class="drink-body">
            <div class="drink-head"><h3>{{ drink.name }}</h3><p class="price">{{ drink.price }}</p></div>
            <dl>
              <div><dt>Size</dt><dd>{{ drink.size }}</dd></div>
              <div><dt>Taste</dt><dd>{{ drink.taste }}</dd></div>
              <div><dt>Caffeine</dt><dd>{{ drink.caffeine }}</dd></div>
              <div><dt>Best for</dt><dd>{{ drink.bestFor }}</dd></div>
            </dl>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu { background: var(--board); color: var(--chalk); }
.kicker { color: var(--gold); font-size: 0.73rem; font-weight: 700; letter-spacing: 0.14em; margin-bottom: 0.75rem; }
.menu h2 { color: var(--chalk); }
.menu-heading { display: flex; align-items: end; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; }
.note { color: rgba(242, 239, 232, 0.7); font-size: 0.9rem; }
.drink-list { display: grid; gap: 1.25rem; }
.drink { background: #f7f5f0; color: var(--ink); border-radius: 0.9rem; overflow: hidden; box-shadow: 0 1rem 2rem rgba(10, 18, 14, 0.12); }
.drink-image { position: relative; background: #e9e6dd; }
.drink img { display: block; width: 100%; height: 12rem; object-fit: cover; }
.drink-image span { position: absolute; top: 0.8rem; left: 0.8rem; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--board); color: var(--gold); font-family: var(--font-display); font-size: 0.8rem; }
.drink-body { padding: 1.2rem 1.25rem 1.4rem; }
.drink-head { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem; margin-bottom: 0.85rem; }
h3 { font-size: 1.24rem; }
.price { font-family: var(--font-display); font-size: 1.3rem; color: var(--clay); white-space: nowrap; }
dl div { display: grid; grid-template-columns: 5.5rem 1fr; gap: 0.5rem; padding: 0.48rem 0; border-top: 1px solid #e0ded5; font-size: 0.9rem; }
dt { color: #66716b; }
dd { margin: 0; }
@media (min-width: 900px) { .drink-list { grid-template-columns: repeat(3, 1fr); } .drink img { height: 13rem; } }
@media (max-width: 520px) { .menu-heading { align-items: flex-start; flex-direction: column; } }
</style>
