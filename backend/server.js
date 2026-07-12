import app from './src/app.js';
import pool from './src/config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    // Sanity check database connection
    await pool.query('SELECT 1');
    console.log('Database connection sanity check passed.');

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
    });
  } catch (error) {
    console.error('Fatal: Database connection failed. Server not started.', error);
    process.exit(1);
  }
}

startServer();
