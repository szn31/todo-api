// Prints the raw documents stored in MongoDB. Run with: npm run show-db
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const Task = require('../src/models/Task');
const connectDatabase = require('../src/config/database');

(async () => {
  await connectDatabase();
  const docs = await Task.collection.find({}).toArray();
  console.log(`Collection "${Task.collection.name}": ${docs.length} document(s)`);
  docs.forEach((doc) => console.log(doc));
  await mongoose.disconnect();
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
