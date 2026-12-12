# Video plan (target: about 4 minutes 30 seconds; limit 3 to 5 minutes)

## Before recording
- Check that the database is reachable. Delete old test tasks (Atlas: Browse Collections) or run the delete requests.
- Import the Postman collection. Open VS Code and a terminal. Increase the font size.
- Close `.env` (it contains your password) and anything private.
- Record with OBS Studio, Zoom (share screen and record) or the Windows Snipping Tool.
- Do one practice run.

## Script
| Time | Show | Say |
|---|---|---|
| 0:00-0:20 | README | "This is my To-Do List REST API, built with Express, Mongoose and MongoDB." |
| 0:20-0:55 | Folder tree, `Task.js`, `taskRoutes.js` | "The code is split into model, routes, controllers and middleware. The title is required, trimmed and at most 100 characters. isCompleted is false by default. The ID and timestamps are automatic." |
| 0:55-1:10 | Terminal: `npm start` | "The server checks the database connection before it starts listening." |
| 1:10-1:35 | Postman request 1, then "Missing title" and "Title over 100 characters" | "POST returns 201 with the new task. Invalid data returns 400." |
| 1:35-1:55 | Requests 2 and 3 | "GET returns all tasks, or one task by its ID, with 200." |
| 1:55-2:25 | 4a, 4b, 4c | "PATCH changes one field. The completed query filters the list." |
| 2:25-2:45 | 4d | "PUT replaces the task, so the description and due date are now null. updatedAt changed." |
| 2:45-3:10 | Stop the server (Ctrl+C), `npm start`, request 3. Then `npm run show-db` | "The data is still there after a restart, so it is stored in the database." |
| 3:10-3:35 | Request 5, then "Get deleted task", "Update unknown ID", "Broken JSON" | "DELETE returns 204. Missing tasks give 404, and broken JSON gives 400." |
| 3:35-4:05 | Database failure (see below) | "If the database is unavailable, the client gets a clean 500. Details stay in the server log." |
| 4:05-4:20 | `errorHandler.js`, `app.js` | "express.json parses the body and one global handler catches all errors." |
| 4:20-4:30 | `npm test`, GitHub page | "All automated tests pass. The code is on GitHub. Thank you." |

## Showing a database failure
- **Atlas:** stop the server, put a wrong password in `MONGODB_URI`, run `npm start` and show that the server refuses to start with a clear message. Change the password back.
- **Local MongoDB:** while the API runs, stop the MongoDB service (Windows: `services.msc`; macOS: `brew services stop mongodb-community`). Send GET /api/tasks to show the 500 response, start the service again and send the request once more to show that the API recovers.
