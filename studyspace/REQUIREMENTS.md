# Requirements prompt

Build Roomly, a campus study space reservation application for students using the campus library and learning hub. Use Vue 3 as a single page application, Pinia for shared state, an Express REST API and SQLite for persistence. Keep the interface and documentation in English.

As a student, I want to browse sessions by day and space so I can find a room with enough seats. Show the room name, location, time, type, capacity and remaining seats. Let me select one of the next seven days and filter by room. Show a clear empty state if no sessions match.

As a student, I want to reserve seats by entering a booking name and a whole number of seats. Confirm the booking when enough seats remain, update availability and show the booking in My bookings. Reject missing names, invalid seat counts and requests exceeding the remaining capacity with a clear message. A full session must not accept another booking.

As a student, I want to cancel a confirmed booking. After confirmation, mark it cancelled, release its seats and show it in the Cancelled tab. Do not release seats twice if a booking was already cancelled. Let me browse a space directory and open its sessions.

Save rooms, sessions and bookings in SQLite. After refreshing the page or restarting the server, confirmed and cancelled bookings and the resulting availability must remain consistent. Initialise sample rooms and sessions for a fresh installation. Provide commands for installation, database initialization, development and production startup, and include a screenshot in the README.

## Follow-up requirements

- Use a capacity rule across bookings for each session. Calculate availability from confirmed bookings and check capacity when saving.
- Include a space directory and separate confirmed and cancelled booking views.
- Add a modern responsive layout with illustrated room cards and availability indicators.
- Let students filter sessions by time and group size, preview selected seats, and see a confirmation receipt after booking.
