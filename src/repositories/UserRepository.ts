import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createUser(user: User): Promise<User> {
    try {
      const { name, email, password_hash, profile_info } = user;
      const result = await this.pool.query(
        'INSERT INTO Users (name, email, password_hash, profile_info) VALUES ($1, $2, $3, $4) RETURNING *',
        [name, email, password_hash, profile_info]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating user: ${error.message}`);
    }
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Error retrieving user by ID: ${error.message}`);
    }
  }

  async updateUser(id: number, user: Partial<User>): Promise<User | null> {
    try {
      const fields = Object.keys(user);
      const values = Object.values(user);
      const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ');
      const result = await this.pool.query(
        `UPDATE Users SET ${setClause} WHERE id = $1 RETURNING *`,
        [id, ...values]
      );
      return result.rows[0] || null;
    } catch (error) {
      throw new Error(`Error updating user: ${error.message}`);
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Users WHERE id = $1', [id]);
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }
}
