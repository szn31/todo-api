# Database Setup (MongoDB + Mongoose)

You need **Node.js 20.19 or newer**. The easiest database needs no download:
a free cloud database on MongoDB Atlas.

## Option A: MongoDB Atlas (cloud, nothing to install)
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a free **M0** cluster (any provider and region).
3. **Database Access** -> *Add New Database User*. Choose a username and password
   (use letters and numbers only, so you do not need to encode the password).
4. **Network Access** -> *Add IP Address* -> *Allow Access From Anywhere*
   (`0.0.0.0/0`). This is fine for a student project.
5. **Database** -> *Connect* -> *Drivers*. Copy the connection string. It looks like:
   ```
   mongodb+srv://myuser:<db_password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<db_password>` with your password and add the database name `todo_db`
   after the `.net/`:
   ```
   mongodb+srv://myuser:mypassword@cluster0.abcde.mongodb.net/todo_db?retryWrites=true&w=majority
   ```

## Option B: Local MongoDB
Install MongoDB Community Server from https://www.mongodb.com/try/download/community
(tick "Install as a service" on Windows). Then use:
```
mongodb://127.0.0.1:27017/todo_db
```

## Environment variables
Copy `.env.example` to `.env` (`copy .env.example .env` on Windows) and edit it:

| Variable | Meaning |
|---|---|
| `PORT` | Port of the API (default `3000`) |
| `MONGODB_URI` | Your connection string from Option A or B |

`.env` contains your password, so it is listed in `.gitignore`. Never upload it.

## Run
```bash
npm install
npm start
```
Expected output:
```
Database connected
Server running at http://localhost:3000
```
The `tasks` collection is created automatically when the first task is saved.

## Check the connection
- Open http://localhost:3000/api/tasks in a browser. A new database returns `[]`.
- Show the raw stored documents: `npm run show-db`
  (or look at *Browse Collections* in Atlas).

## Troubleshooting
| Message | Fix |
|---|---|
| `MONGODB_URI is missing` | Create the `.env` file next to `server.js` |
| `MongooseServerSelectionError` | Atlas: check Network Access (step 4) and your internet. Local: start the MongoDB service |
| `bad auth` / `Authentication failed` | Check username and password in the URI |
| `ENOTFOUND` / `querySrv` error | Check the cluster address; try another network |
| `EADDRINUSE` | Change `PORT` in `.env` |
