# Task Manager — Full-Stack Web Application

**Course:** IN3288 Web Front-End Design  
**Assignment:** Assignment 2

## 1. Project Overview

Task Manager is a single-user full-stack web application that allows users to organise and manage daily tasks.

The application uses Vue 3 for the frontend, Pinia for state management, Express.js for the backend REST API, and SQLite for persistent data storage.

## 2. Features

- Create new tasks.
- Rename existing tasks.
- Mark tasks as completed.
- Reactivate completed tasks.
- Delete tasks.
- Filter tasks by All, Active and Completed.
- Validate task titles and reject empty or whitespace-only input.
- Display API and server error messages.
- Preserve tasks after refreshing the browser or restarting the backend.
- Display an appropriate empty state when no tasks are available.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Vue 3 | Frontend interface |
| Pinia | Frontend state management |
| JavaScript | Application logic |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | REST API |
| SQLite | Persistent database |
| better-sqlite3 | SQLite database integration |

## 4. Project Structure

```text
vue-project/
├── src/
│   ├── assets/
│   ├── components/
│   ├── stores/
│   │   └── tasks.js
│   ├── App.vue
│   └── main.js
├── server/
│   ├── database/
│   │   └── tasks.db
│   ├── routes/
│   │   └── tasks.js
│   ├── database.js
│   ├── server.js
│   └── package.json
├── PROMPTS.md
├── README.md
├── package.json
└── .gitignore
```

The SQLite database is generated locally and is excluded from Git version control.

## 5. Installation and Setup

### Requirements

- Node.js
- npm

### Frontend Setup

Open a terminal in the project root directory:

```bash
npm install
npm install pinia
npm run dev
```

The frontend normally runs at:

`http://localhost:5173`

### Backend Setup

Open a second terminal:

```bash
cd server
npm install
npm run dev
```

The backend runs at:

`http://localhost:3000`

The SQLite database and tasks table are created automatically when the backend starts.

## 6. API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Rename a task |
| PATCH | `/api/tasks/:id` | Update completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

Task titles cannot be empty or contain only whitespace. Invalid titles return HTTP 400.

## 7. Database Schema

The application uses an SQLite table named `tasks`.

| Column | Data type | Description |
|---|---|---|
| id | INTEGER | Primary key, automatically incremented |
| title | TEXT | Task description |
| completed | INTEGER | 0 for active, 1 for completed |
| created_at | DATETIME | Task creation timestamp |

## 8. Testing

The application was tested for the following requirements:

- Creating multiple tasks.
- Renaming tasks.
- Completing and reactivating tasks.
- Filtering tasks.
- Deleting tasks.
- Refreshing the browser and checking persistence.
- Restarting the backend and checking persistence.
- Rejecting empty and whitespace-only task titles.
- Testing backend validation using a direct API request.
- Testing error handling when the backend is unavailable.

## 9. Running the Application

Both the frontend and backend must be running simultaneously for the application to work correctly.

Start the frontend and backend in separate terminal windows using the commands above.

## 10. AI Assistance and Code Review

An AI assistant was used to support the development process, including project setup, implementation, debugging and documentation.

The generated code was reviewed and tested. Changes were made to address implementation issues, including connecting the Express task router to the main server.

The prompts, follow-up instructions and development process are documented in `PROMPTS.md`.