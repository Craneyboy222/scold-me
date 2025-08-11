import { query } from './database';

export const runMigration = async (migrationQuery: string) => {
  try {
    await query(migrationQuery);
    console.log('Migration executed successfully');
  } catch (err) {
    console.error('Migration failed', err);
  }
};

export const rollbackMigration = async (rollbackQuery: string) => {
  try {
    await query(rollbackQuery);
    console.log('Rollback executed successfully');
  } catch (err) {
    console.error('Rollback failed', err);
  }
};