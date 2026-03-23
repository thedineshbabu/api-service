# api-service

Sample Express.js REST API for testing **agent-board** workflows. Plain JavaScript (ES modules), no TypeScript.

## Run

- `npm install`
- `npm start` — server on port **4000**
- `npm run dev` — same with `--watch`
- `npm test` — Node built-in test runner

## Endpoints

- `GET /api/health` — `{ "status": "ok" }`
- `GET /api/users` — list users
- `GET /api/users/:id` — single user
- `POST /api/users` — add user (in-memory; lost on restart)

## Known issues (intentional)

These are left in on purpose so agents have clear fixes:

- No input validation on `POST /api/users`
- No centralized error-handling middleware
- No CORS configuration
- Unknown user id still responds with **200** (should be **404**)
- **Missing `express.json()`** — JSON bodies are not parsed (POST bug)
