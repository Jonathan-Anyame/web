import { defineStore } from 'pinia'
export function dateKey(offset = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-')
}
async function request(path, options) {
  const response = await fetch('/api' + path, {
    ...options, headers: { 'Content-Type': 'application/json', ...options?.headers }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'Request failed.')
  return data
}
export const useRoomStore = defineStore('roomly', {
  state: () => ({ sessions: [], rooms: [], bookings: [], date: dateKey(), view: 'discover',
    filter: 'All spaces', timeFilter: 'All times', partySize: 1, availableOnly: false, receipt: null, loading: false, error: '', notice: '', selected: null, busy: false }),
  getters: {
    visibleSessions(state) {
      return state.sessions.filter(s => {
        const timeMatches = state.timeFilter === 'All times' ||
          (state.timeFilter === 'Morning' ? s.start < '12:00' : s.start >= '12:00')
        return s.date === state.date && (state.filter === 'All spaces' || s.roomName === state.filter) &&
          timeMatches && (!state.availableOnly || s.available >= state.partySize)
      })
    },
    confirmedCount: state => state.bookings.filter(b => b.status === 'confirmed').length
  },
  actions: {
    async refresh() {
      this.loading = true
      this.error = ''
      try {
        const [sessions, rooms, bookings] = await Promise.all([request('/sessions'), request('/rooms'), request('/bookings')])
        Object.assign(this, { sessions, rooms, bookings })
      } catch (e) { this.error = e.message } finally { this.loading = false }
    },
    async book(name, seats) {
      this.busy = true
      try {
        const booking = await request('/bookings', { method: 'POST', body: JSON.stringify({ sessionId: this.selected.id, name, seats }) })
        this.receipt = booking
        this.selected = null
        this.notice = ''
        await this.refresh()
        return true
      } catch (e) { return e.message } finally { this.busy = false }
    },
    async cancel(id) {
      this.busy = true
      try {
        await request('/bookings/' + id + '/cancel', { method: 'PATCH' })
        this.notice = 'Booking cancelled. Seats are available again.'
        await this.refresh()
        return true
      } catch (e) { this.error = e.message; return false } finally { this.busy = false }
    }
  }
})
