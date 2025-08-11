/* Migration configuration */
import { migrate } from 'postgres-migrations';
import pool from './database';

export const runMigrations = async () => {
  try {
    await migrate({ client: await pool.connect() }, 'migrations');
    console.log('Migrations ran successfully');
  } catch (error) {
    console.error('Migration error:', error);
  }
};