const ApiError = require('../utils/ApiError');

// A MongoDB ObjectId is 24 hexadecimal characters
const OBJECT_ID = /^[0-9a-f]{24}$/i;

// An ID in the wrong format cannot exist, so answer 404 without querying the database
module.exports = (req, res, next, id) => {
  if (!OBJECT_ID.test(id)) {
    throw new ApiError(404, 'Task not found');
  }
  next();
};
