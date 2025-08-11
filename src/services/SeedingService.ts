import { Pool } from 'pg';

export class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seed() {
    try {
      await this.pool.query('INSERT INTO Users (name, email, password_hash) VALUES ($1, $2, $3)', ['John Doe', 'john@example.com', 'hashedpassword']);
      console.log('Seeding completed successfully');
    } catch (error) {
      console.error('Seeding error:', error);
      throw error;
    }
  }
}
