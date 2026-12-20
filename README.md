# TaskFlow – MERN Task Manager

A small full-stack task manager to plan and track work. Create tasks with a priority, status and due date, then search, filter, edit, and delete them.

**Problem solved:** keeping personal/team to-dos in one place with clear priority, status and overdue visibility.

## Features
- Create, read, update, delete tasks (full CRUD)
- Priority (low/medium/high), status (todo/in-progress/done), optional due date
- Search by title, filter by status and priority
- Overdue highlighting and live status counters
- Client-side and server-side validation with clear error messages
- Centralised error handling (400 validation/bad id/bad JSON, 404, 500)

## Tech stack
MongoDB + Mongoose · Express.js · React 18 (Vite) · Node.js · Jest + Supertest (tests)

## Architecture
```
taskflow/
├── backend/
│   ├── src/
│   │   ├── config/db.js            # Mongo connection
│   │   ├── models/Task.js          # schema + validation
│   │   ├── controllers/            # request handling logic
│   │   ├── routes/                 # REST routes
│   │   ├── middleware/errorHandler.js
│   │   ├── app.js                  # express app (testable)
│   │   └── server.js               # entry point
│   └── tests/tasks.test.js         # API + DB tests
└── frontend/
    └── src/ (App, api.js, components/TaskForm, TaskItem, Filters)
```

### API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks?status=&priority=&search=` | List / filter tasks |
| GET | `/api/tasks/:id` | Get one task |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Setup
Prerequisites: Node 18+, MongoDB running locally (or a MongoDB Atlas URI).

```bash
# Backend
cd backend
npm install
cp .env.example .env     # edit MONGO_URI if needed
npm run dev              # http://localhost:5000

# Frontend (new terminal)
cd frontend
npm install
npm run dev              # http://localhost:5173 (proxies /api to :5000)
```

## Tests
```bash
cd backend && npm test
```
Uses `mongodb-memory-server` (downloads a MongoDB binary on first run) and covers creation, validation, filtering/search, update, delete, 404 and invalid-id handling.

## Known limitations
- No authentication / multi-user support
- No pagination (fine for small lists)
- No frontend automated tests (manual testing only)

## Screenshots
_Add 1–2 screenshots or a short demo link here._

## AI development experience (Code0)

I used the Code0 VS Code extension (connected through OpenRouter with a free model) while building and reviewing this project.

### 1. Understanding the controller code
- **Asked:** Explain `taskController.js` function by function.
- **How it helped:** It walked through the `pick()` field whitelist, the regex escaping used in search, and the 404 handling in each CRUD function.
- **What I verified:** I read the file myself and checked each explanation against the code. I found one inaccuracy: it said delete uses `pick()`, but delete has no request body, only the id from the URL.
- **Outcome:** I understand how the API prevents mass-assignment and how search and filtering work.
