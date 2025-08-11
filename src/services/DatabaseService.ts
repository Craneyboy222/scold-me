import { Client } from 'pg';
import { validate } from '../lib/validation';

export class DatabaseService {
  private client: Client;

  constructor() {
    this.client = new Client({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: parseInt(process.env.DB_PORT || '5432', 10)
    });
  }

  async connect() {
    try {
      await this.client.connect();
      console.log('Database connected successfully');
    } catch (error) {
      console.error('Failed to connect to the database:', error);
      throw error;
    }
  }

  async query(queryText: string, params?: any[]) {
    try {
      const res = await this.client.query(queryText, params);
      return res.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }

  async disconnect() {
    try {
      await this.client.end();
      console.log('Database connection closed');
    } catch (error) {
      console.error('Error closing the database connection:', error);
      throw error;
    }
  }
}
