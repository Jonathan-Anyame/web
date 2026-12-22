# Q&A practice

## Explain Roomly

- **Who uses it?** Students looking for a study room or group session.
- **What is the core rule?** Confirmed bookings cannot exceed a session's room capacity. Cancelled bookings do not count toward the total.
- **How does a click travel?** In `src/App.vue`, the form calls the Pinia action in `src/store.js`. It sends JSON to POST `/api/bookings` in `server/index.js`. The route reads and writes SQLite through `server/db.js`, then the store refreshes the displayed data.
- **Why SQLite?** It stores related records in a local file and supports transactions. Rooms have sessions; sessions have bookings.
- **Why a transaction?** The capacity check and insert belong together so simultaneous requests cannot both use the same remaining seats.
- **What happens on cancellation?** The PATCH route changes status to cancelled. The session query sums confirmed bookings only, so seats become available.
- **Where is the database?** `data/roomly.sqlite` is created on initialization. The schema is in `server/db.js`.

## Practical practice

1. Open the app and use browser developer tools to inspect a session card's HTML and CSS.
2. In `src/App.vue`, change the heading text, save, and observe the update.
3. Add a JavaScript variable such as `const example = '123'` in a scratch file and explain its type.
4. Locate the Vue template, CSS and JavaScript files and explain each role.
5. Show a booking in the database using a SQLite viewer, then cancel it in the app and inspect its status.
6. Review your changes, commit the assessed version and push it to your Gitee repository. Create a tag and submit its name.

## Web basics

- A URL identifies a resource. The root path is `/`. HTTP 404 means the requested resource was not found.
- HTML provides elements such as `<p>hello</p>`; CSS controls their appearance; JavaScript adds behavior. The HTML title appears in the browser tab.
- A link uses `<a href="page.html">Page</a>`; an image uses `<img src="image.gif" alt="Description">`.
- A block example is `<div id="stu2" class="student">Jack</div>`. CSS can target an ID with `#student` or a class with `.student`.
- SVG describes vector shapes that scale cleanly; JPG stores pixels and suits photographs.
- Form inputs can collect a name and password. Radio buttons allow one choice in a named group; checkboxes allow multiple choices.

## Small practice examples

```html
<title>Study spaces</title>
<p class="love">Love</p>
<div id="stu2" class="student">Jack</div>
<label>Name <input name="name"></label>
<label>Password <input type="password" name="password"></label>
<fieldset>
  <legend>Choose a room type</legend>
  <label><input type="radio" name="room" value="quiet"> Quiet</label>
  <label><input type="radio" name="room" value="group"> Group</label>
</fieldset>
<fieldset>
  <legend>Choose facilities</legend>
  <label><input type="checkbox" name="wifi"> Wi-Fi</label>
  <label><input type="checkbox" name="board"> Whiteboard</label>
</fieldset>
```

```css
.love { color: red; font-size: 2rem; }
#student { color: blue; }
```

The ID selector above matches an element with `id="student"`. To style Jack's block, use `#stu2` or `.student` instead.

```js
const example = '123'
```

The quotes make `example` a string. A link uses an anchor with an `href`, for example `<a href="couscous.html">Couscous</a>`. An image uses a source path, for example `<img src="spoon.gif" alt="Spoon">`. Relative paths are resolved from the current document's location.

## Demonstration checklist

1. Run `npm run dev` and open the local URL.
2. Filter to a room, choose a day and reserve seats. Explain the form, Pinia action, Express route and SQLite insert.
3. Refresh and restart the server. Show the saved booking.
4. Cancel it and show the restored availability and cancelled history.
5. Run `npm run verify` to check validation, capacity and restart persistence in a temporary database.
6. Show the repository's assessed tag and explain the changes made during development.
