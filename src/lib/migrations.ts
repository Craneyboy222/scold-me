import { Pool } from 'pg';

export async function runMigrations(pool: Pool) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Example migration
    await client.query('CREATE TABLE IF NOT EXISTS example_table (id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL)');
    await client.query('COMMIT');
    console.log('Migration executed successfully');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Migration failed', error);
    throw error;
  } finally {
    client.release();
  }
}
