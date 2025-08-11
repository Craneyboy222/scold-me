import { Pool } from 'pg';

export class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      max: 10,
      idleTimeoutMillis: 30000
    });
  }

  getPool() {
    return this.pool;
  }

  async closePool() {
    await this.pool.end();
    console.log('Connection pool closed');
  }
}
