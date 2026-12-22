import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'

const dir = await mkdtemp(join(tmpdir(), 'roomly-verify-'))
let child
async function start() {
  child = spawn(process.execPath, ['server/index.js'], {
    env: { ...process.env, PORT: '0', ROOMLY_DATA_DIR: dir },
    stdio: ['ignore', 'pipe', 'inherit']
  })
  return await new Promise((resolve, reject) => {
    let output = ''
    child.stdout.on('data', chunk => {
      output += chunk.toString()
      const match = output.match(/Roomly is running at (http:\/\/localhost:\d+)/)
      if (match) resolve(match[1])
    })
    child.once('exit', code => reject(new Error('Server exited: ' + code)))
    child.once('error', reject)
  })
}
async function stop() {
  if (!child || child.exitCode !== null) return
  const exited = once(child, 'exit')
  child.kill('SIGTERM')
  await exited
  child = null
}
async function call(base, path, method = 'GET', body) {
  const response = await fetch(base + '/api' + path, {
    method, headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  })
  return { status: response.status, data: await response.json() }
}
try {
  let base = await start()
  let sessions = (await call(base, '/sessions')).data
  const session = sessions.find(s => s.available > 0)
  assert.ok(session)
  const invalid = await call(base, '/bookings', 'POST', { sessionId: session.id, name: '', seats: 1 })
  assert.equal(invalid.status, 400)
  assert.ok(invalid.data.error)
  const full = await call(base, '/bookings', 'POST', { sessionId: session.id, name: 'Demo', seats: session.available + 1 })
  assert.equal(full.status, 409)
  const booked = await call(base, '/bookings', 'POST', { sessionId: session.id, name: 'Verification', seats: session.available })
  assert.equal(booked.status, 201)
  const id = booked.data.id
  sessions = (await call(base, '/sessions')).data
  assert.equal(sessions.find(s => s.id === session.id).available, 0)
  await stop()
  base = await start()
  assert.equal((await call(base, '/bookings')).data.find(b => b.id === id).status, 'confirmed')
  assert.equal((await call(base, '/sessions')).data.find(s => s.id === session.id).available, 0)
  assert.equal((await call(base, '/bookings/' + id + '/cancel', 'PATCH')).status, 200)
  assert.equal((await call(base, '/bookings/' + id + '/cancel', 'PATCH')).status, 409)
  assert.equal((await call(base, '/sessions')).data.find(s => s.id === session.id).available, session.available)
  await stop()
  base = await start()
  assert.equal((await call(base, '/bookings')).data.find(b => b.id === id).status, 'cancelled')
  console.log('Passed: validation, capacity, booking, restart persistence, cancellation and restored seats.')
} finally {
  await stop()
  await rm(dir, { recursive: true, force: true })
}
