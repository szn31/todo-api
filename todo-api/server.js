require('dotenv').config({ quiet: true });

const app = require('./src/app');
const connectDatabase = require('./src/config/database');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await connectDatabase(); // stop here if the database is not reachable
    console.log('Database connected');

    app.listen(PORT, (error) => {
      if (error) throw error; // for example: the port is already in use
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Could not start the server:', error.name, error.message);
    process.exit(1);
  }
}

start();
