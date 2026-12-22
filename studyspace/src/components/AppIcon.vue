<script setup>
defineProps({ name: String, size: { type: Number, default: 20 } })
const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  calendar: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  door: 'M4 21h16 M6 21V4l11-2v19 M17 5h3v16 M13 12h.1',
  layers: 'M12 3l9 5-9 5-9-5 9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',
  users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 6v6l4 2',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  chevron: 'M9 18l6-6-6-6',
  close: 'M18 6L6 18 M6 6l12 12',
  check: 'M5 12l4 4L19 6',
  book: 'M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2z M12 6v15',
  spark: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  arrow: 'M4 12h15 M13 6l6 6-6 6',
  sliders: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 4v6 M6 14v6',
  seat: 'M6 12V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6 M4 12h16v5H4z M7 17v4 M17 17v4',
  filter: 'M4 7h16 M7 12h10 M10 17h4'
}
</script>
<template><svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name] || paths.grid" /></svg></template>
