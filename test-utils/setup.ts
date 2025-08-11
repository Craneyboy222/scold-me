import { pool } from '../src/db';

beforeAll(async () => {
  await pool.query('CREATE DATABASE testdb');
});

afterAll(async () => {
  await pool.query('DROP DATABASE testdb');
  await pool.end();
});