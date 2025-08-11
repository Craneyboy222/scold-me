import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { method } = req;

    if (method === 'GET') {
      const resources = await pool.query('SELECT * FROM Resources');
      return res.status(200).json(resources.rows);
    }

    if (method === 'POST') {
      const { title, description, url, category } = req.body;

      if (!title || !description || !url || !category) {
        return res.status(400).json({ error: 'Invalid input' });
      }

      const result = await pool.query('INSERT INTO Resources (title, description, url, category) VALUES ($1, $2, $3, $4) RETURNING id', [title, description, url, category]);

      return res.status(201).json({ resourceId: result.rows[0].id });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Resources API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}