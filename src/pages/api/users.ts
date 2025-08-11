import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcrypt';
import { pool } from '../../lib/db';
import { validateUserInput } from '../../lib/validators';
import { authenticateToken } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    if (method === 'GET') {
      const users = await pool.query('SELECT id, name, email, profile_info FROM Users');
      return res.status(200).json(users.rows);
    }

    if (method === 'POST') {
      const { name, email, password, profile_info } = req.body;

      if (!validateUserInput(name, email, password)) {
        return res.status(400).json({ error: 'Invalid input' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const result = await pool.query('INSERT INTO Users (name, email, password_hash, profile_info) VALUES ($1, $2, $3, $4) RETURNING id', [name, email, passwordHash, profile_info]);

      return res.status(201).json({ userId: result.rows[0].id });
    }

    if (method === 'PUT' || method === 'DELETE') {
      const user = authenticateToken(req);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const { id } = req.query;

      if (method === 'PUT') {
        const { name, profile_info } = req.body;
        await pool.query('UPDATE Users SET name = $1, profile_info = $2 WHERE id = $3', [name, profile_info, id]);
        return res.status(200).json({ message: 'User updated' });
      }

      if (method === 'DELETE') {
        await pool.query('DELETE FROM Users WHERE id = $1', [id]);
        return res.status(200).json({ message: 'User deleted' });
      }
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('User API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}