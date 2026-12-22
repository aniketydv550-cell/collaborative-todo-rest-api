# Collaborative To-Do List REST API

A Node.js, Express, and MongoDB REST API for creating, reading, updating, filtering, and deleting tasks.

## Requirements
- Node.js 20+
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`.
3. Set `MONGODB_URI` in `.env`.
   - Local: `mongodb://127.0.0.1:27017/collaborative_todo`
   - Atlas: paste your database connection string (keep credentials private).
4. Start development server: `npm run dev`
5. Health check: `http://localhost:5000/api/health`

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks?completed=true` | Filter completed tasks |
| GET | `/api/tasks/:id` | Get one task |
| PUT | `/api/tasks/:id` | Replace/update supplied task fields; title required |
| PATCH | `/api/tasks/:id` | Partially update supplied fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example create body
```json
{
  "title": "Finish REST API assignment",
  "description": "Complete implementation and report",
  "isCompleted": false,
  "dueDate": "2026-12-30T12:00:00.000Z"
}
```

## Responses
- `201` task created
- `200` successful read/update/delete
- `400` invalid payload, query, or ID
- `404` task or route not found
- `500` unexpected server error

The Task model uses MongoDB ObjectId identifiers and automatic `createdAt` / `updatedAt` timestamps.

## Security and operational notes
Helmet sets common HTTP security headers, JSON bodies are limited to 10 KB, and rate limiting is enabled. Configure `CLIENT_ORIGIN` for the trusted frontend origin. Do not commit `.env` or publish database credentials. This coursework API is a functional project baseline; add authentication, authorization, automated tests, logging/monitoring, and deployment-specific hardening before real production use.

## Postman
Import `postman/Collaborative-ToDo-REST-API.postman_collection.json` into Postman. The collection uses `baseUrl` and `taskId` variables. Create a task first, then copy its returned `_id` into `taskId`.
