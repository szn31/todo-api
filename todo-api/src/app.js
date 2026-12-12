const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.disable('x-powered-by');       // do not advertise the framework
app.use(express.json());           // parse JSON request bodies

app.use('/api/tasks', taskRoutes); // all task endpoints

app.use(notFound);                 // unknown URL -> 404
app.use(errorHandler);             // must be registered last

module.exports = app;
