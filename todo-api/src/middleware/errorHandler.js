// Global error handler. Express knows it is one because it has four arguments.
// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  // 1. Broken JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }

  // 2. Rules defined on the database model
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: Object.values(err.errors).map((e) => e.message),
    });
  }

  // 3. Expected client errors (400, 404, 413 and so on)
  if (err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ error: err.message, details: err.details });
  }

  // 4. Anything else: log it on the server, but hide the details from the client
  console.error(err);
  return res.status(500).json({ error: 'Internal Server Error' });
};
