import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export function getPool() {
  return pool;
}

export async function closePool() {
  await pool.end();
}