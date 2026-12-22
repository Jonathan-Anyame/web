<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoomStore, dateKey } from './store'
import AppIcon from './components/AppIcon.vue'
import HeroArt from './components/HeroArt.vue'
const store = useRoomStore()
const nav = [
  { id: 'discover', label: 'Discover', icon: 'grid' },
  { id: 'bookings', label: 'My bookings', icon: 'calendar' },
  { id: 'spaces', label: 'Space directory', icon: 'door' }
]
const days = Array.from({ length: 7 }, (_, i) => ({ key: dateKey(i), date: new Date(dateKey(i) + 'T12:00:00'), label: i === 0 ? 'Today' : '' }))
const format = (key, options) => new Date(key + 'T12:00:00').toLocaleDateString('en-GB', options)
const weekday = d => d.date.toLocaleDateString('en-GB', { weekday: 'short' })
const title = computed(() => nav.find(n => n.id === store.view)?.label)
const name = ref('')
const seats = ref(1)
const formError = ref('')
const bookingTab = ref('Confirmed')
const visibleBookings = computed(() => store.bookings.filter(b => b.status === bookingTab.value.toLowerCase()))
function openBooking(session) {
  store.selected = session
  name.value = ''
  seats.value = 1
  formError.value = ''
}
async function submit() {
  if (!name.value.trim() || name.value.trim().length > 80) { formError.value = 'Enter a name of 1 to 80 characters.'; return }
  if (!Number.isInteger(seats.value) || seats.value < 1 || seats.value > store.selected.available) {
    formError.value = 'Choose a whole number within the available seats.'; return
  }
  const result = await store.book(name.value, seats.value)
  if (result !== true) formError.value = result
}
async function cancelBooking(id) {
  if (window.confirm('Cancel this booking and release its seats?')) await store.cancel(id)
}
function navigate(view) {
  store.view = view
  store.notice = ''
  store.error = ''
}
onMounted(() => store.refresh())
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 26V8l11-5 11 5v18H5Z" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M11 26V12l10-3v17M16 18h.1" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <div><strong>Roomly</strong><span>Campus spaces</span></div>
      </div>
      <div class="nav-label">WORKSPACE</div>
      <nav aria-label="Main navigation">
        <button v-for="item in nav" :key="item.id" :class="['nav-item', { active: store.view === item.id }]" @click="navigate(item.id)">
          <AppIcon :name="item.icon" :size="19"/><span>{{ item.label }}</span>
          <span v-if="item.id === 'bookings' && store.confirmedCount" class="nav-count">{{ store.confirmedCount }}</span>
        </button>
      </nav>
      <div class="sidebar-bottom">
        <div class="side-note"><div class="note-icon"><AppIcon name="book" :size="19"/></div><div><strong>Campus Library</strong><span>Study space service</span></div></div>
      </div>
    </aside>
    <div class="main-wrap">
      <header class="topbar">
        <div class="breadcrumb"><span>Campus spaces</span><AppIcon name="chevron" :size="15"/><strong>{{ title }}</strong></div>
        <div class="profile"><div class="avatar">RL</div><span>Student workspace</span></div>
      </header>
      <main class="content">
        <div v-if="store.notice" class="message success" role="status"><AppIcon name="check" :size="18"/>{{ store.notice }}<button aria-label="Dismiss" @click="store.notice = ''"><AppIcon name="close" :size="16"/></button></div>
        <div v-if="store.error" class="message error" role="alert">{{ store.error }} <button @click="store.refresh()">Retry</button></div>
        <template v-if="store.view === 'discover'">
          <section class="hero">
            <div class="hero-copy"><div class="hero-kicker"><span></span> CAMPUS STUDY SPACES</div>
              <h1>Find your study space.</h1>
              <p>Browse available sessions and reserve a seat<br class="desktop-break"/> for solo work or group study.</p>
            </div>
            <HeroArt />
          </section>
          <section class="schedule">
            <div class="section-heading"><div><div class="eyebrow">AVAILABILITY</div><h2>Browse sessions</h2></div>
              <div class="select-wrap"><AppIcon name="filter" :size="17"/><select v-model="store.filter" aria-label="Filter spaces"><option>All spaces</option><option v-for="room in store.rooms" :key="room.id">{{ room.name }}</option></select></div>
            </div>
            <div class="date-strip" aria-label="Choose a day">
              <button v-for="day in days" :key="day.key" :class="['day', { selected: store.date === day.key }]" :aria-pressed="store.date === day.key" @click="store.date = day.key">
                <span>{{ day.label || weekday(day) }}</span><strong>{{ day.date.getDate() }}</strong>
              </button>
            </div>
            <div class="list-heading"><div><strong>{{ format(store.date, { weekday: 'long', day: 'numeric', month: 'long' }) }}</strong><span class="result-count">{{ store.visibleSessions.length }} sessions</span></div><span class="list-label">SEAT AVAILABILITY</span></div>
            <div class="session-list">
              <article v-for="session in store.visibleSessions" :key="session.id" class="session-card">
                <div :class="['room-tile', 'room-' + session.roomId]"><AppIcon :name="session.roomId === 2 ? 'book' : session.roomId === 3 ? 'layers' : 'door'" :size="25"/></div>
                <div class="session-info"><div class="room-title"><h3>{{ session.roomName }}</h3><span class="type-tag">{{ session.type }}</span></div>
                  <div class="meta"><span><AppIcon name="pin" :size="14"/>{{ session.location }}</span><span><AppIcon name="clock" :size="14"/>{{ session.start }} – {{ session.end }}</span></div>
                </div>
                <div class="availability"><strong :class="{ full: !session.available }">{{ session.available }} / {{ session.capacity }} seats</strong>
                  <div class="meter"><span :style="{ width: (session.available / session.capacity * 100) + '%' }"></span></div>
                </div>
                <button class="book-button" :disabled="!session.available" @click="openBooking(session)">{{ session.available ? 'Book' : 'Full' }} <AppIcon v-if="session.available" name="chevron" :size="15"/></button>
              </article>
              <p v-if="!store.loading && !store.visibleSessions.length" class="empty">No sessions for this selection.</p>
            </div>
          </section>
        </template>
        <template v-else-if="store.view === 'bookings'">
          <div class="page-heading"><div class="eyebrow">YOUR ACTIVITY</div><h1>My bookings</h1><p>Review reservations and release seats when plans change.</p></div>
          <div class="tabs"><button v-for="tab in ['Confirmed', 'Cancelled']" :key="tab" :class="{ current: bookingTab === tab }" @click="bookingTab = tab">{{ tab }}</button></div>
          <div class="session-list">
            <article v-for="booking in visibleBookings" :key="booking.id" class="session-card">
              <div class="room-tile room-1"><AppIcon name="calendar" :size="24"/></div>
              <div class="session-info"><div class="room-title"><h3>{{ booking.roomName }}</h3><span class="type-tag">{{ booking.status }}</span></div>
              <div class="meta"><span>{{ booking.name }} · {{ booking.seats }} seats</span><span>{{ format(booking.date, { day: 'numeric', month: 'short' }) }} · {{ booking.start }} – {{ booking.end }}</span></div></div>
              <button v-if="booking.status === 'confirmed'" class="outline-button" :disabled="store.busy" @click="cancelBooking(booking.id)">Cancel</button>
            </article>
            <p v-if="!visibleBookings.length" class="empty">No {{ bookingTab.toLowerCase() }} bookings yet.</p>
          </div>
          <button class="book-button back-button" @click="navigate('discover')">Browse sessions <AppIcon name="chevron" :size="15"/></button>
        </template>
        <template v-else>
          <div class="page-heading"><div class="eyebrow">CAMPUS LIBRARY</div><h1>Space directory</h1><p>Explore the rooms available for study on campus.</p></div>
          <div class="directory-grid">
            <article v-for="room in store.rooms" :key="room.id" class="directory-card">
              <div :class="['directory-art', 'room-' + room.id]"><AppIcon :name="room.id === 2 ? 'book' : room.id === 3 ? 'layers' : 'door'" :size="44"/></div>
              <div class="directory-body"><span class="type-tag">{{ room.type }}</span><h2>{{ room.name }}</h2>
                <div class="meta"><span><AppIcon name="pin" :size="15"/>{{ room.location }}</span><span><AppIcon name="users" :size="15"/> {{ room.capacity }} seats</span></div>
                <button class="outline-button" @click="store.filter = room.name; navigate('discover')">View sessions <AppIcon name="chevron" :size="15"/></button>
              </div>
            </article>
          </div>
        </template>
      </main>
    </div>
    <div v-if="store.selected" class="overlay" @click.self="!store.busy && (store.selected = null)" @keydown.esc="!store.busy && (store.selected = null)">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button class="dialog-close" aria-label="Close booking dialog" :disabled="store.busy" @click="store.selected = null"><AppIcon name="close"/></button>
        <div class="eyebrow">RESERVE A SEAT</div><h2 id="dialog-title">Book {{ store.selected.roomName }}</h2>
        <p>{{ format(store.selected.date, { weekday: 'short', day: 'numeric', month: 'short' }) }} · {{ store.selected.start }} – {{ store.selected.end }} · {{ store.selected.available }} seats available</p>
        <form @submit.prevent="submit">
          <label>Booking name<input v-model="name" autofocus maxlength="80" placeholder="e.g. Alex Morgan" required /></label>
          <label>Number of seats<input v-model.number="seats" type="number" min="1" :max="store.selected.available" required /></label>
          <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
          <button class="book-button submit-button" :disabled="store.busy">{{ store.busy ? 'Saving…' : 'Confirm booking' }} <AppIcon name="check" :size="17"/></button>
        </form>
      </section>
    </div>
  </div>
</template>
