const ApiError = require('../utils/ApiError');

const ALLOWED_FIELDS = ['title', 'description', 'isCompleted', 'dueDate'];

// Accepts 2026-12-31 or 2026-12-31T17:00:00Z (or with an offset like +05:45)
const ISO_DATE =
  /^(\d{4})-(\d{2})-(\d{2})(T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?(Z|[+-]([01]\d|2[0-3]):[0-5]\d))?$/;

function isValidDate(value) {
  if (typeof value !== 'string') return false;
  const match = ISO_DATE.exec(value);
  if (!match) return false;
  const [year, month, day] = match.slice(1, 4).map(Number);
  // JavaScript turns 30 February into March, so check the calendar day ourselves
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  return year >= 1 && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

// The NUL character can cut text short in a database, so reject it
const isText = (value) => typeof value === 'string' && !value.includes('\u0000');

// mode: 'create' (POST), 'replace' (PUT) or 'partial' (PATCH)
const validateTask = (mode) => (req, res, next) => {
  const body = req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new ApiError(400, 'Request body must be a JSON object (Content-Type: application/json)');
  }

  const errors = [];
  const has = (field) => Object.hasOwn(body, field);

  Object.keys(body)
    .filter((field) => !ALLOWED_FIELDS.includes(field))
    .forEach((field) => errors.push(`unknown field: ${field}`));

  if (mode !== 'partial' && !has('title')) {
    errors.push('title is required');
  }

  if (has('title')) {
    if (!isText(body.title)) errors.push('title must be a string');
    else if (body.title.trim() === '') errors.push('title cannot be empty');
    else if ([...body.title.trim()].length > 100) {
      errors.push('title must be at most 100 characters');
    }
  }

  if (has('description') && body.description !== null && !isText(body.description)) {
    errors.push('description must be a string or null');
  }

  if (has('isCompleted') && typeof body.isCompleted !== 'boolean') {
    errors.push('isCompleted must be true or false');
  }

  if (has('dueDate') && body.dueDate !== null && !isValidDate(body.dueDate)) {
    errors.push('dueDate must be an ISO 8601 date, for example 2026-12-31T17:00:00Z');
  }

  if (mode === 'partial' && Object.keys(body).length === 0) {
    errors.push('send at least one field to update');
  }

  if (errors.length > 0) {
    throw new ApiError(400, 'Validation failed', errors);
  }

  next();
};

module.exports = validateTask;
