import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { authenticateToken } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    if (method === 'GET') {
      const projects = await pool.query('SELECT * FROM Projects');
      return res.status(200).json(projects.rows);
    }

    if (method === 'POST') {
      const user = authenticateToken(req);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const { title, description, status } = req.body;
      const result = await pool.query('INSERT INTO Projects (user_id, title, description, status) VALUES ($1, $2, $3, $4) RETURNING id', [user.userId, title, description, status]);

      return res.status(201).json({ projectId: result.rows[0].id });
    }

    if (method === 'PUT' || method === 'DELETE') {
      const user = authenticateToken(req);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized' });
      }

      const { id } = req.query;

      if (method === 'PUT') {
        const { title, description, status } = req.body;
        await pool.query('UPDATE Projects SET title = $1, description = $2, status = $3 WHERE id = $4', [title, description, status, id]);
        return res.status(200).json({ message: 'Project updated' });
      }

      if (method === 'DELETE') {
        await pool.query('DELETE FROM Projects WHERE id = $1', [id]);
        return res.status(200).json({ message: 'Project deleted' });
      }
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Projects API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}