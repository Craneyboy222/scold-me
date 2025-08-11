import { Request, Response } from 'express';
import { db } from '../database';
import { logger } from '../utils/logger';

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const newCategory = await db('Categories').insert({ name }).returning('*');
    res.status(201).json(newCategory);
  } catch (error) {
    logger.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
