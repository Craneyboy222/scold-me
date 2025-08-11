import { Request, Response } from 'express';
import { db } from '../database';
import { logger } from '../utils/logger';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const notifications = await db('Notifications').where({ user_id: userId }).orderBy('timestamp', 'desc');
    res.status(200).json(notifications);
  } catch (error) {
    logger.error('Error retrieving notifications:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await db('Notifications').where({ id }).update({ read_status: true });
    res.status(200).json({ message: 'Notification marked as read' });
  } catch (error) {
    logger.error('Error marking notification as read:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
