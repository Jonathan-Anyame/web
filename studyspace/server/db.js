import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = process.env.ROOMLY_DATA_DIR || fileURLToPath(new URL('../data/', import.meta.url))
mkdirSync(dir, { recursive: true })
export const db = new DatabaseSync(join(dir, 'roomly.sqlite'))
db.exec('PRAGMA foreign_keys = ON')
export const localDate = (offset = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
export function initialise() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY, name TEXT NOT NULL, location TEXT NOT NULL,
      capacity INTEGER NOT NULL CHECK(capacity > 0), type TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY, room_id INTEGER NOT NULL REFERENCES rooms(id),
      date TEXT NOT NULL, start TEXT NOT NULL, end TEXT NOT NULL,
      UNIQUE(room_id, date, start)
    );
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY, session_id INTEGER NOT NULL REFERENCES sessions(id),
      name TEXT NOT NULL, seats INTEGER NOT NULL CHECK(seats > 0),
      status TEXT NOT NULL CHECK(status IN ('confirmed','cancelled')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `)
  const room = db.prepare('INSERT OR IGNORE INTO rooms VALUES (?, ?, ?, ?, ?)')
  for (const r of [
    [1, 'The Atrium', 'Library · Level 1', 8, 'Group'],
    [2, 'The Nook', 'Library · Level 2', 4, 'Quiet'],
    [3, 'Studio 04', 'Learning Hub · Level 1', 12, 'Workshop']
  ]) room.run(...r)
  const session = db.prepare('INSERT OR IGNORE INTO sessions(room_id,date,start,end) VALUES (?,?,?,?)')
  for (let day = 0; day < 7; day++) {
    for (const roomId of [1, 2, 3]) {
      for (const [start, end] of [['09:00','10:30'], ['11:00','12:30'], ['14:00','15:30']])
        session.run(roomId, localDate(day), start, end)
    }
  }
  if (!db.prepare("SELECT 1 FROM bookings WHERE name = 'Maya Chen' LIMIT 1").get()) {
    const s = db.prepare('SELECT id FROM sessions WHERE room_id = 1 AND date = ? AND start = ?').get(localDate(), '09:00')
    const s2 = db.prepare('SELECT id FROM sessions WHERE room_id = 2 AND date = ? AND start = ?').get(localDate(), '11:00')
    const insert = db.prepare("INSERT INTO bookings(session_id,name,seats,status) VALUES (?,?,?,'confirmed')")
    insert.run(s.id, 'Library study group', 3)
    insert.run(s2.id, 'Maya Chen', 2)
  }
}
