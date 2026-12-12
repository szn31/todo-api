const mongoose = require('mongoose');

async function connectDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Copy .env.example to .env first.');
  }
  // Give up after 5 seconds instead of waiting 30 seconds when MongoDB is unreachable
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

module.exports = connectDatabase;
