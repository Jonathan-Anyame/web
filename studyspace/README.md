# Roomly · Campus study spaces

Roomly helps students find and reserve seats in campus study rooms. It includes a seven day session browser, room and time filters, a group size selector, illustrated room cards, a space directory, seat reservations and cancellation history. The booking form previews selected seats and shows a receipt after confirmation. A booking reduces availability; cancelling it releases the seats.

## Preview

![Roomly session browser](docs/roomly-preview.jpg)

## Local setup

Requirements: Node.js 22.13 or later (with the built-in SQLite module) and npm.

From this directory:

```bash
npm install
npm run db:init
npm run dev
```

Open http://localhost:3000. The server also initializes the database on startup. Data is stored in `data/roomly.sqlite` and remains there across restarts. Set `ROOMLY_DATA_DIR` to use another data directory. Set `PORT` to change the listening port, for example `PORT=3001 npm run dev`.

For a production build:

```bash
npm run build
npm start
```

Open the same local URL. Node may print an experimental SQLite warning on some versions.

## How it works

- `src/App.vue` renders the browser, directory, booking form and booking history.
- `src/store.js` holds Pinia state and calls the API.
- `server/index.js` implements the Express routes and serves the app.
- `server/db.js` defines the SQLite schema and seeds rooms and sessions.
- `server/init.js` initializes the database from the command line.
- `REQUIREMENTS.md` records the requirements prompt and follow-ups.
- `docs/assessment-notes.md` contains explanations and practice tasks.

The browser sends a booking request to Express. The server checks the session's confirmed seat total and inserts the booking in a transaction. The store then reloads bookings and availability. The dashboard also refreshes every 30 seconds while the page is visible. Cancellation changes the booking status, so the same seat calculation releases its seats.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/rooms` | List rooms |
| GET | `/api/sessions` | List sessions and available seats; optional `date=YYYY-MM-DD` |
| GET | `/api/bookings` | List bookings |
| POST | `/api/bookings` | Reserve with `sessionId`, `name`, `seats` |
| PATCH | `/api/bookings/:id/cancel` | Cancel a confirmed booking |

## Verification

Run the automated checks using an isolated temporary database:

```bash
npm run verify
```

This checks invalid input, capacity, booking, cancellation and persistence across restarts.

## Verify the workflow

1. Choose a day and room, then book seats in a session. Check the reduced availability and the entry in My bookings.
2. Refresh the page and restart the server. The booking and availability should persist.
3. Cancel the booking. Check the Cancelled tab and the restored seats.
4. Try booking more seats than are available. The form or API should reject it with a message.

## Submission

Push this directory as a repository to Gitee, then tag the assessed commit (for example `v1.0-assessment`). Submit the repository URL and the actual tag to your assessor. Include the prompt and preview in the commit.

This assessment demo uses a shared booking workspace: My bookings shows all bookings in the local database. The sample names are demonstration data.
