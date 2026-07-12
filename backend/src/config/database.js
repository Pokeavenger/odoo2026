import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Log query helper for debugging in development
if (process.env.NODE_ENV === 'development') {
  const originalQuery = pool.query;
  pool.query = function (...args) {
    // console.log('Executing query:', args[0]);
    return originalQuery.apply(this, args);
  };
}

export default pool;
