# Collaborative To-Do List REST API

A REST API for a shared task list, built with Node.js, Express 5, Mongoose and MongoDB.

## Quick start
1. Set up the database: see [DATABASE_SETUP.md](DATABASE_SETUP.md) (a free MongoDB Atlas cloud database needs no download)
2. `npm install`
3. Copy `.env.example` to `.env` and put your connection string in `MONGODB_URI`
4. `npm start`

## Endpoints
| Method | URL | Success | Errors |
|---|---|---|---|
| POST | `/api/tasks` | 201 | 400, 500 |
| GET | `/api/tasks` (`?completed=true\|false`) | 200 | 400, 500 |
| GET | `/api/tasks/:id` | 200 | 404, 500 |
| PUT | `/api/tasks/:id` | 200 | 400, 404, 500 |
| PATCH | `/api/tasks/:id` | 200 | 400, 404, 500 |
| DELETE | `/api/tasks/:id` | 204 | 404, 500 |

PUT replaces the whole task (title is required, other fields left out are reset).
PATCH changes only the fields you send.

## Task fields
| Field | Type | Rules |
|---|---|---|
| `id` | ObjectId | Generated automatically (stored as `_id`) |
| `title` | String | Required, trimmed, 1 to 100 characters |
| `description` | String or null | Optional |
| `isCompleted` | Boolean | Default `false` |
| `dueDate` | Date or null | Optional, ISO 8601 (a time needs a zone, e.g. `Z`) |
| `createdAt`, `updatedAt` | Timestamp | Set automatically |

Unknown fields are rejected with 400.

## Project structure
```
todo-api/
├── server.js                 entry point: connect to database, start server
├── src/
│   ├── app.js                Express app and middleware order
│   ├── config/database.js    database connection
│   ├── models/Task.js        data schema (Mongoose)
│   ├── routes/taskRoutes.js  URL and method mapping
│   ├── controllers/          logic for each endpoint
│   ├── middleware/           validation, ID check, 404, error handler
│   └── utils/ApiError.js     error with a status code
├── tests/api.test.js         automated tests
├── scripts/showTasks.js      prints stored documents (npm run show-db)
├── postman/                  Postman collection
├── api.http                  VS Code REST Client requests
├── docs/VIDEO_SCRIPT.md      demonstration plan
├── DATABASE_SETUP.md
└── .env.example
```

## Testing
- `npm test` runs 9 automated tests. They use the database in `.env` and delete the tasks they create (use a development database).
- Postman: import `postman/Todo-API.postman_collection.json` and run it from top to bottom.

## Limitations
There is no login or per-user ownership: all clients share one task list.
