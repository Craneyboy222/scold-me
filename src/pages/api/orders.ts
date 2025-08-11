import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { authenticateToken } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    if (method === 'GET') {
      const user = authenticateToken(req);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const messages = await pool.query('SELECT * FROM Messages WHERE receiver_id = $1', [user.userId]);
      return res.status(200).json(messages.rows);
    }

    if (method === 'POST') {
      const user = authenticateToken(req);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const { receiver_id, content } = req.body;
      await pool.query('INSERT INTO Messages (sender_id, receiver_id, content, timestamp) VALUES ($1, $2, $3, NOW())', [user.userId, receiver_id, content]);

      return res.status(201).json({ message: 'Message sent' });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Messages API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}