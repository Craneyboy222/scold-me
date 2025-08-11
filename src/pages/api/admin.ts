import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { authenticateToken, isAdmin } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    const user = authenticateToken(req);

    if (!user || !isAdmin(user)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    if (method === 'GET') {
      const users = await pool.query('SELECT id, name, email FROM Users');
      return res.status(200).json(users.rows);
    }

    if (method === 'DELETE') {
      const { id } = req.query;
      await pool.query('DELETE FROM Users WHERE id = $1', [id]);
      return res.status(200).json({ message: 'User deleted by admin' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Admin API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}