/* Seeding configuration */
import pool from './database';

export const seedDatabase = async () => {
  try {
    const client = await pool.connect();
    await client.query('BEGIN');
    // Example: Insert initial data
    await client.query("INSERT INTO users (name, email, password_hash) VALUES ('Admin', 'admin@enterpriseapp.com', 'hashedpassword')");
    await client.query('COMMIT');
    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Seeding error:', error);
  }
};