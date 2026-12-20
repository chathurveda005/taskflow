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
![TaskFlow app](screenshots/app.png)

## AI development experience (Code0)

I used the Code0 VS Code extension (connected through OpenRouter with a free model) to review, understand and test this project.

### 1. Understanding the controller code
- **Asked:** Explain `taskController.js` function by function.
- **How it helped:** It walked through the `pick()` field whitelist, the regex escaping used in search, and the 404 handling in each CRUD function.
- **What I verified:** I read the file myself and checked each explanation against the code. I found one inaccuracy: it said delete uses `pick()`, but delete has no request body, only the id from the URL.
- **Outcome:** I understand how the API prevents mass-assignment and how search and filtering work.
### 2. Understanding error handling
- **Asked:** Explain `errorHandler.js` and how it handles different error types.
- **How it helped:** It explained how Mongoose validation errors, invalid ids, and malformed JSON become 400 responses, and unexpected errors become a generic 500.
- **What I verified:** I opened `errorHandler.js` and checked each case against the code. I also noticed one unclear remark in its answer about "errors before route matching", because `notFound` is a normal 404 handler and not an error.
- **Outcome:** I understand how errors flow from the controllers through `next(err)` to one central handler.
### 3. Planning pagination for GET /api/tasks
- **Asked:** How to add `page` and `limit` query params to `GET /api/tasks` (plan only, no file changes).
- **How it helped:** It proposed changing only `getTasks`, with defaults (page 1, limit 10), a cap of 50, and a `(page - 1) * limit` skip formula.
- **What I verified:** I reviewed the plan against my controller. The input handling is correct, but I noticed two gaps: it returns no total count, so a client cannot know how many pages exist, and my React frontend has no pagination controls, so applying it as-is would silently show only 10 tasks.
- **Outcome:** I did not apply the change. I kept it as a documented future improvement, which is listed under known limitations, and would add `total`/`totalPages` to the response and a pager to the UI first.
### 3. Planning pagination for GET /api/tasks
- **Asked:** How to add `page` and `limit` query params to `GET /api/tasks` (plan only, no file changes).
- **How it helped:** It proposed changing only `getTasks`, with defaults (page 1, limit 10), a cap of 50, and a `(page - 1) * limit` skip formula.
- **What I verified:** I reviewed the plan against my controller. The input handling is correct, but I noticed two gaps: it returns no total count, so a client cannot know how many pages exist, and my React frontend has no pagination controls, so applying it as-is would silently show only 10 tasks.
- **Outcome:** I did not apply the change. I kept it as a documented future improvement, which is listed under known limitations, and would add `total`/`totalPages` to the response and a pager to the UI first.