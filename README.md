HEAD
# TaskFlow — MERN Project & Task Manager

A personal workspace for organizing projects and tasks, tracking priorities, deadlines and progress.

## Features
- JWT registration/login; passwords hashed with bcrypt.
- User-scoped projects and tasks.
- Create, edit and delete projects and tasks.
- Task status (To Do, In Progress, Completed), priority and due dates.
- Dashboard counts, search and status/project filters.
- Protected API routes, validation and centralized error handling.

## Stack
React + Vite · Node.js · Express · MongoDB + Mongoose · JWT · bcryptjs · express-validator.

## Run on Windows (PowerShell)
1. Install Node.js 20+ and have MongoDB running locally or use MongoDB Atlas.
2. Copy `server/.env.example` to `server/.env`; set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Terminal 1: `cd server`, `npm install`, `npm run dev`.
4. Terminal 2: `cd client`, `npm install`, `npm run dev`.
5. Open `http://localhost:5173`. Vite proxies `/api` to Express on port 5000.

## Structure
`client/` contains the React SPA; `server/` contains Express routes, controllers, Mongoose models, authentication middleware and validators.

## API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST /api/projects`, `PATCH/DELETE /api/projects/:id`
- `GET/POST /api/tasks`, `PATCH/DELETE /api/tasks/:id`
- `GET /api/dashboard/summary`

Project/task/dashboard endpoints require `Authorization: Bearer <token>`.

## Testing
Run `npm test` from `server/` after configuring `TEST_MONGODB_URI` to a disposable test database. Also manually test register/login, project CRUD, task CRUD, filtering, status changes, sign-out and protected endpoints. Do not use production data for tests.

## Code0 usage record — complete with genuine observations
The assessment requires real use of the Code0 VS Code extension. Do not claim activities that were not performed. Record actual prompts, outputs, independent checks and outcomes:
1. **Codebase exploration** — prompt/action: [fill in]; Code0 result: [fill in]; independent check: trace API calls through routes/controllers/models; outcome: [fill in].
2. **Backend/API review** — prompt/action: [fill in]; Code0 result: [fill in]; independently test authentication, ownership and validation; outcome: [fill in].
3. **Frontend integration** — prompt/action: [fill in]; Code0 result: [fill in]; verify browser network requests and error states; outcome: [fill in].
4. **Debugging** — prompt/action: [fill in]; Code0 diagnosis: [fill in]; reproduce and verify the fix; outcome: [fill in].
5. **Quality/testing** — prompt/action: [fill in]; Code0 suggestion: [fill in]; run tests and manual workflows; outcome: [fill in].

## Screenshots/demo
Add genuine screenshots or a short screen recording after running the app (dashboard, project creation, task creation/editing and status update).

## Known limitations
- MVP stores bearer tokens in localStorage; production should consider secure HttpOnly cookies and CSRF protection.
- No password reset, email verification, teams, roles or pagination.
- No deployment configuration is included.
# Taskflow

