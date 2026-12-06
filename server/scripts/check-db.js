import { pool } from '../src/config/database.js';

const [rows] = await pool.query(
  'SELECT COUNT(*) AS user_count FROM users'
);

console.log(rows);

await pool.end();
