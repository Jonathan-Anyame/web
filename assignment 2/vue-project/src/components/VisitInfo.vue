<script setup>
import { computed } from 'vue'

const props = defineProps({ visit: Object })
const today = computed(() => new Date().getDay())
</script>

<template>
  <section class="section visit" id="visit">
    <div class="wrap">
      <p class="kicker">COME BY WHEN YOU CAN</p>
      <h2>{{ visit.title }}</h2>
      <p class="sample">{{ visit.sampleNote }}</p>
      <div class="visit-grid">
        <div class="card hours-card">
          <p class="card-label">WE'RE HERE FOR YOUR BREAK</p>
          <h3>Opening hours</h3>
          <table><tbody>
            <tr v-for="(h, i) in visit.hours" :key="h.day" :class="{ today: i === today }">
              <th scope="row">{{ h.day }}<span v-if="i === today"> <span class="today-label">TODAY</span></span></th>
              <td>{{ h.time }}</td>
            </tr>
          </tbody></table>
        </div>
        <div class="card details-card">
          <div>
            <p class="card-label">DROP IN</p>
            <h3>{{ visit.locationTitle }}</h3>
            <address><span v-for="line in visit.address" :key="line">{{ line }}</span></address>
          </div>
          <div class="contact-block">
            <p class="card-label">SAY HELLO</p>
            <h3>{{ visit.contactTitle }}</h3>
            <p class="contact"><a :href="`mailto:${visit.email}`">{{ visit.email }} <span aria-hidden="true">↗</span></a><a :href="`tel:${visit.phone.replace(/\s/g, '')}`">{{ visit.phone }} <span aria-hidden="true">↗</span></a></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.visit { background: var(--gold); }
.kicker, .card-label { color: #67502a; font-size: 0.7rem; font-weight: 700; letter-spacing: 0.14em; }
.kicker { margin-bottom: 0.75rem; }
.sample { margin: 0.55rem 0 2rem; color: #544a36; }
.visit-grid { display: grid; gap: 1rem; }
.card { background: var(--paper); border: 1px solid rgba(29, 38, 35, 0.08); border-radius: 0.85rem; padding: 1.4rem clamp(1.1rem, 3vw, 1.8rem); }
.card-label { margin: 0 0 0.4rem; color: var(--clay); }
h3 { font-size: 1.28rem; margin-bottom: 0.8rem; }
table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
th, td { text-align: left; padding: 0.58rem 0.25rem; border-bottom: 1px solid #e0ded5; font-weight: 400; }
td { text-align: right; font-variant-numeric: tabular-nums; }
tr.today th, tr.today td { color: var(--board); font-weight: 700; }
.today-label { display: inline-block; margin-left: 0.25rem; padding: 0.12rem 0.4rem; border-radius: 999px; background: #e9e6dd; color: var(--clay); font-size: 0.58rem; letter-spacing: 0.06em; vertical-align: 0.08rem; }
.details-card { display: grid; align-content: start; gap: 1.5rem; }
address { font-style: normal; color: #45514b; }
address span { display: block; }
.contact { display: grid; gap: 0.5rem; }
.contact a { width: fit-content; color: var(--ink); text-underline-offset: 0.2rem; }
.contact a span { color: var(--clay); margin-left: 0.25rem; }
@media (min-width: 800px) { .visit-grid { grid-template-columns: 1.1fr 0.9fr; gap: 1.25rem; } .details-card { align-content: stretch; } }
</style>
