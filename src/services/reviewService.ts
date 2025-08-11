import { Request, Response } from 'express';
import { db } from '../database';
import { logger } from '../utils/logger';

export const createReview = async (req: Request, res: Response) => {
  try {
    const { userId, productId, rating, comment } = req.body;
    if (rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    const newReview = await db('Reviews').insert({ user_id: userId, product_id: productId, rating, comment }).returning('*');
    res.status(201).json(newReview);
  } catch (error) {
    logger.error('Error creating review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
