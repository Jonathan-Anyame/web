<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoomStore, dateKey } from './store'
import AppIcon from './components/AppIcon.vue'
import HeroArt from './components/HeroArt.vue'
import RoomArt from './components/RoomArt.vue'

const store = useRoomStore()
const nav = [
  { id: 'discover', label: 'Discover', icon: 'grid' },
  { id: 'bookings', label: 'Bookings', icon: 'calendar' },
  { id: 'spaces', label: 'Spaces', icon: 'door' }
]
const days = Array.from({ length: 7 }, (_, i) => ({
  key: dateKey(i), date: new Date(dateKey(i) + 'T12:00:00'), label: i === 0 ? 'Today' : ''
}))
const format = (key, options) => new Date(key + 'T12:00:00').toLocaleDateString('en-GB', options)
const weekday = d => d.date.toLocaleDateString('en-GB', { weekday: 'short' })
const todayAvailable = computed(() => store.sessions.filter(s => s.date === dateKey() && s.available > 0).length)
const name = ref('')
const seats = ref(1)
const formError = ref('')
const bookingTab = ref('Confirmed')
const visibleBookings = computed(() => store.bookings.filter(b => b.status === bookingTab.value.toLowerCase()))
const modalOpen = computed(() => Boolean(store.selected || store.receipt))
let refreshTimer
function openBooking(session) {
  store.selected = session
  name.value = ''
  seats.value = Math.min(store.partySize, session.available)
  formError.value = ''
}
function closeModal() {
  if (store.busy) return
  store.selected = null
  store.receipt = null
}
function onKey(event) {
  if (event.key === 'Escape') closeModal()
}
async function submit() {
  if (!name.value.trim() || name.value.trim().length > 80) {
    formError.value = 'Enter a name of 1 to 80 characters.'
    return
  }
  if (!Number.isInteger(seats.value) || seats.value < 1 || seats.value > store.selected.available) {
    formError.value = 'Choose a whole number within the available seats.'
    return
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
function resetFilters() {
  store.filter = 'All spaces'
  store.timeFilter = 'All times'
  store.partySize = 1
  store.availableOnly = false
}
onMounted(() => {
  store.refresh()
  window.addEventListener('keydown', onKey)
  refreshTimer = window.setInterval(() => {
    if (!document.hidden && !store.busy && !store.selected) store.refresh()
  }, 30000)
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  window.clearInterval(refreshTimer)
})
</script>

<template>
  <div class="app-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <button class="brand" aria-label="Roomly home" @click="navigate('discover')">
          <span class="brand-mark"><svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 26V8l11-5 11 5v18H5Z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="M11 26V12l10-3v17M16 18h.1" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          <span class="brand-text">Roomly<small>Campus spaces</small></span>
        </button>
        <nav aria-label="Main navigation">
          <button v-for="item in nav" :key="item.id" :class="['nav-item', { active: store.view === item.id }]" :aria-current="store.view === item.id ? 'page' : undefined" @click="navigate(item.id)">
            <AppIcon :name="item.icon" :size="18"/>{{ item.label }}
          </button>
        </nav>
        <div class="profile"><span class="profile-dot"></span> Student workspace</div>
      </div>
    </header>
    <main class="content">
      <div v-if="store.notice" class="message success" role="status"><AppIcon name="check" :size="18"/>{{ store.notice }}<button aria-label="Dismiss" @click="store.notice = ''"><AppIcon name="close" :size="16"/></button></div>
      <div v-if="store.error" class="message error" role="alert">{{ store.error }} <button @click="store.refresh()">Retry</button></div>

      <template v-if="store.view === 'discover'">
        <section class="hero">
          <div class="hero-copy">
            <div class="hero-kicker"><span></span> CAMPUS STUDY SPACES</div>
            <h1>Find your next study spot.</h1>
            <p>Explore campus spaces, check live seat availability and reserve a session in seconds.</p>
          </div>
          <HeroArt />
        </section>

        <section class="overview" aria-label="Workspace overview">
          <div class="stat"><span class="stat-icon lavender"><AppIcon name="seat"/></span><div><strong>{{ todayAvailable }}</strong><small>Available today</small></div></div>
          <div class="stat"><span class="stat-icon peach"><AppIcon name="door"/></span><div><strong>{{ store.rooms.length }}</strong><small>Campus spaces</small></div></div>
          <button class="stat stat-link" @click="navigate('bookings')"><span class="stat-icon mint"><AppIcon name="calendar"/></span><div><strong>{{ store.confirmedCount }}</strong><small>Confirmed bookings</small></div><AppIcon name="chevron" :size="16"/></button>
        </section>

        <section class="schedule">
          <div class="section-heading"><div><div class="eyebrow">SESSION EXPLORER</div><h2>Browse sessions</h2></div>
            <div class="party-control"><span><AppIcon name="users" :size="17"/> Group size</span>
              <button aria-label="Decrease group size" :disabled="store.partySize <= 1" @click="store.partySize--"><AppIcon name="minus" :size="15"/></button>
              <strong aria-live="polite">{{ store.partySize }}</strong>
              <button aria-label="Increase group size" :disabled="store.partySize >= 12" @click="store.partySize++"><AppIcon name="plus" :size="15"/></button>
            </div>
          </div>
          <div class="date-strip" aria-label="Choose a day">
            <button v-for="day in days" :key="day.key" :class="['day', { selected: store.date === day.key }]" :aria-pressed="store.date === day.key" @click="store.date = day.key">
              <span>{{ day.label || weekday(day) }}</span><strong>{{ day.date.getDate() }}</strong>
            </button>
          </div>
          <div class="filter-row">
            <div class="filters">
              <label class="select-wrap"><AppIcon name="door" :size="16"/><select v-model="store.filter" aria-label="Filter spaces"><option>All spaces</option><option v-for="room in store.rooms" :key="room.id">{{ room.name }}</option></select></label>
              <label class="select-wrap"><AppIcon name="clock" :size="16"/><select v-model="store.timeFilter" aria-label="Filter times"><option>All times</option><option>Morning</option><option>Afternoon</option></select></label>
              <label class="toggle"><input v-model="store.availableOnly" type="checkbox"/><span>Fits group</span></label>
            </div>
            <span class="result-count">{{ store.visibleSessions.length }} sessions</span>
          </div>
          <div class="session-grid">
            <article v-for="session in store.visibleSessions" :key="session.id" :class="['session-card', 'theme-' + session.roomId]">
              <div class="card-visual"><RoomArt :room="session.roomId"/><span :class="['availability-tag', { sold: session.available < store.partySize }]"><i></i>{{ !session.available ? 'Full' : session.available < store.partySize ? 'Limited' : 'Available' }}</span></div>
              <div class="card-body">
                <div class="room-title"><h3>{{ session.roomName }}</h3><span class="type-tag">{{ session.type }}</span></div>
                <div class="meta"><span><AppIcon name="pin" :size="15"/>{{ session.location }}</span><span><AppIcon name="clock" :size="15"/>{{ session.start }} – {{ session.end }}</span></div>
                <div class="seat-line"><span>Seat availability</span><strong>{{ session.available }} / {{ session.capacity }} free</strong></div>
                <div class="meter" :aria-label="session.reserved + ' seats reserved out of ' + session.capacity"><span :style="{ width: (session.reserved / session.capacity * 100) + '%' }"></span></div>
                <button class="book-button" :disabled="session.available < store.partySize" @click="openBooking(session)">
                  {{ session.available < store.partySize ? 'Not enough seats' : 'Book session' }} <AppIcon v-if="session.available >= store.partySize" name="arrow" :size="17"/>
                </button>
              </div>
            </article>
          </div>
          <div v-if="!store.loading && !store.visibleSessions.length" class="empty">No sessions match these filters. <button class="text-button" @click="resetFilters">Clear filters</button></div>
        </section>
      </template>

      <template v-else-if="store.view === 'bookings'">
        <div class="page-heading"><div class="eyebrow">YOUR ACTIVITY</div><h1>Booking history</h1><p>Review reservations and release seats when plans change.</p></div>
        <div class="tabs"><button v-for="tab in ['Confirmed', 'Cancelled']" :key="tab" :class="{ current: bookingTab === tab }" @click="bookingTab = tab">{{ tab }}</button></div>
        <div class="booking-list">
          <article v-for="booking in visibleBookings" :key="booking.id" class="booking-row">
            <div class="stat-icon lavender"><AppIcon name="calendar"/></div>
            <div class="booking-info"><div class="room-title"><h3>{{ booking.roomName }}</h3><span class="type-tag">{{ booking.status }}</span></div>
              <div class="meta"><span>{{ booking.name }} · {{ booking.seats }} seats</span><span>{{ format(booking.date, { day: 'numeric', month: 'short' }) }} · {{ booking.start }} – {{ booking.end }}</span></div>
            </div>
            <button v-if="booking.status === 'confirmed'" class="outline-button" :disabled="store.busy" @click="cancelBooking(booking.id)">Cancel</button>
          </article>
        </div>
        <p v-if="!visibleBookings.length" class="empty">No {{ bookingTab.toLowerCase() }} bookings yet.</p>
        <button class="book-button back-button" @click="navigate('discover')">Browse sessions <AppIcon name="arrow" :size="16"/></button>
      </template>

      <template v-else>
        <div class="page-heading"><div class="eyebrow">CAMPUS LIBRARY</div><h1>Space directory</h1><p>Explore rooms and find the right setting for your group.</p></div>
        <div class="session-grid">
          <article v-for="room in store.rooms" :key="room.id" :class="['session-card', 'theme-' + room.id]">
            <div class="card-visual"><RoomArt :room="room.id"/></div>
            <div class="card-body"><div class="room-title"><h3>{{ room.name }}</h3><span class="type-tag">{{ room.type }}</span></div>
              <div class="meta"><span><AppIcon name="pin" :size="15"/>{{ room.location }}</span><span><AppIcon name="users" :size="15"/>{{ room.capacity }} seats</span></div>
              <button class="book-button" @click="resetFilters(); store.filter = room.name; navigate('discover')">View sessions <AppIcon name="arrow" :size="17"/></button>
            </div>
          </article>
        </div>
      </template>
    </main>

    <div v-if="modalOpen" class="overlay" @click.self="closeModal">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button class="dialog-close" aria-label="Close dialog" :disabled="store.busy" @click="closeModal"><AppIcon name="close"/></button>
        <template v-if="store.selected">
          <div class="eyebrow">RESERVE A SESSION</div><h2 id="dialog-title">Book {{ store.selected.roomName }}</h2>
          <p>{{ format(store.selected.date, { weekday: 'short', day: 'numeric', month: 'short' }) }} · {{ store.selected.start }} – {{ store.selected.end }}</p>
          <form @submit.prevent="submit">
            <label>Booking name<input v-model="name" autofocus maxlength="80" placeholder="e.g. Alex Morgan" required /></label>
            <div class="seat-picker">
              <div><strong>Seats to reserve</strong><small>{{ store.selected.available }} seats currently free</small></div>
              <div class="stepper"><button type="button" aria-label="Remove seat" :disabled="seats <= 1" @click="seats--"><AppIcon name="minus" :size="16"/></button>
                <strong aria-live="polite">{{ seats }}</strong>
                <button type="button" aria-label="Add seat" :disabled="seats >= store.selected.available" @click="seats++"><AppIcon name="plus" :size="16"/></button></div>
            </div>
            <div class="seat-preview" aria-label="Seat occupancy preview">
              <span v-for="n in store.selected.capacity" :key="n" :class="n <= store.selected.reserved ? 'occupied' : n <= store.selected.reserved + seats ? 'chosen' : 'free'"><AppIcon name="seat" :size="18"/></span>
            </div>
            <div class="legend"><span><i class="occupied"></i> Reserved</span><span><i class="chosen"></i> Your seats</span><span><i class="free"></i> Free</span></div>
            <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
            <button class="book-button submit-button" :disabled="store.busy">{{ store.busy ? 'Saving…' : 'Confirm booking' }} <AppIcon name="check" :size="17"/></button>
          </form>
        </template>
        <template v-else-if="store.receipt">
          <div class="receipt-icon"><AppIcon name="check" :size="29"/></div>
          <div class="eyebrow">RESERVATION SAVED</div><h2 id="dialog-title">Booking confirmed</h2>
          <p>Your seats are reserved and availability has been updated.</p>
          <div class="receipt-details"><strong>{{ store.receipt.roomName }}</strong>
            <span>{{ format(store.receipt.date, { weekday: 'short', day: 'numeric', month: 'short' }) }} · {{ store.receipt.start }} – {{ store.receipt.end }}</span>
            <span>{{ store.receipt.name }} · {{ store.receipt.seats }} seats</span>
            <small>Booking #{{ store.receipt.id }}</small>
          </div>
          <button class="book-button submit-button" @click="closeModal(); bookingTab = 'Confirmed'; navigate('bookings')">View bookings <AppIcon name="arrow" :size="17"/></button>
          <button class="text-button receipt-done" @click="closeModal()">Continue browsing</button>
        </template>
      </section>
    </div>
  </div>
</template>
