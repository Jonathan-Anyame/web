import express from 'express'
import { fileURLToPath } from 'node:url'
import { db, initialise } from './db.js'

initialise()
const app = express()
app.use(express.json())
const sessionQuery = `
  SELECT s.id, s.date, s.start, s.end, r.id AS roomId, r.name AS roomName,
    r.location, r.capacity, r.type,
    COALESCE(SUM(CASE WHEN b.status = 'confirmed' THEN b.seats ELSE 0 END),0) AS reserved
  FROM sessions s JOIN rooms r ON r.id = s.room_id
  LEFT JOIN bookings b ON b.session_id = s.id
`
const bookingQuery = `
  SELECT b.id, b.name, b.seats, b.status, b.created_at AS createdAt,
    s.id AS sessionId, s.date, s.start, s.end, r.name AS roomName, r.location
  FROM bookings b JOIN sessions s ON s.id = b.session_id JOIN rooms r ON r.id = s.room_id
`
app.get('/api/rooms', (_req, res) => res.json(db.prepare('SELECT * FROM rooms ORDER BY id').all()))
app.get('/api/sessions', (req, res) => {
  const date = req.query.date
  if (date !== undefined && (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)))
    return res.status(400).json({ error: 'Choose a date in YYYY-MM-DD format.' })
  const rows = date
    ? db.prepare(sessionQuery + ' WHERE s.date = ? GROUP BY s.id ORDER BY s.start, r.id').all(date)
    : db.prepare(sessionQuery + ' GROUP BY s.id ORDER BY s.date, s.start, r.id').all()
  res.json(rows.map(row => ({ ...row, available: row.capacity - row.reserved })))
})
app.get('/api/bookings', (_req, res) => {
  res.json(db.prepare(bookingQuery + ' ORDER BY b.id DESC').all())
})
app.post('/api/bookings', (req, res) => {
  const { sessionId, name, seats } = req.body ?? {}
  if (!Number.isInteger(sessionId) || sessionId < 1)
    return res.status(400).json({ error: 'Choose a session.' })
  if (typeof name !== 'string' || !name.trim() || name.trim().length > 80)
    return res.status(400).json({ error: 'Enter a name of 1 to 80 characters.' })
  if (!Number.isInteger(seats) || seats < 1)
    return res.status(400).json({ error: 'Enter a whole number of seats, at least 1.' })
  db.exec('BEGIN IMMEDIATE')
  try {
    const session = db.prepare(sessionQuery + ' WHERE s.id = ? GROUP BY s.id').get(sessionId)
    if (!session || seats > session.capacity - session.reserved) {
      db.exec('ROLLBACK')
      return res.status(session ? 409 : 404).json({ error: session ? 'Not enough seats remain. Choose fewer seats or another session.' : 'Session not found.' })
    }
    const result = db.prepare("INSERT INTO bookings(session_id,name,seats,status) VALUES (?,?,?,'confirmed')")
      .run(sessionId, name.trim(), seats)
    db.exec('COMMIT')
    res.status(201).json(db.prepare(bookingQuery + ' WHERE b.id = ?').get(result.lastInsertRowid))
  } catch (error) {
    db.exec('ROLLBACK')
    console.error(error)
    res.status(500).json({ error: 'Could not save the booking. Please try again.' })
  }
})
app.patch('/api/bookings/:id/cancel', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isSafeInteger(id) || id < 1) return res.status(400).json({ error: 'Invalid booking.' })
  const booking = db.prepare('SELECT status FROM bookings WHERE id = ?').get(id)
  if (!booking) return res.status(404).json({ error: 'Booking not found.' })
  if (booking.status === 'cancelled') return res.status(409).json({ error: 'This booking is already cancelled.' })
  db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id)
  res.json(db.prepare(bookingQuery + ' WHERE b.id = ?').get(id))
})
app.use('/api', (_req, res) => res.status(404).json({ error: 'Endpoint not found.' }))
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' })
  console.error(err)
  res.status(500).json({ error: 'Something went wrong. Please try again.' })
})
if (process.argv.includes('--dev')) {
  const { createServer } = await import('vite')
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' })
  app.use(vite.middlewares)
} else {
  app.use(express.static(fileURLToPath(new URL('../dist/', import.meta.url))))
  app.get('/{*path}', (_req, res) => res.sendFile(fileURLToPath(new URL('../dist/index.html', import.meta.url))))
}
const port = Number(process.env.PORT || 3000)
const server = app.listen(port, () => console.log('Roomly is running at http://localhost:' + server.address().port))
