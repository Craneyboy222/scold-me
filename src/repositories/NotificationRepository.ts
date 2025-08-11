import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const { user_id, message, timestamp, read_status } = notification;
      const result = await this.pool.query(
        'INSERT INTO Notifications (user_id, message, timestamp, read_status) VALUES ($1, $2, $3, $4) RETURNING *',
        [user_id, message, timestamp, read_status]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating notification: ${error.message}`);
    }
  }

  async getNotificationsForUser(userId: number): Promise<Notification[]> {
    try {
      const result = await this.pool.query('SELECT * FROM Notifications WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Error retrieving notifications for user: ${error.message}`);
    }
  }

  async markAsRead(notificationId: number): Promise<void> {
    try {
      await this.pool.query('UPDATE Notifications SET read_status = true WHERE id = $1', [notificationId]);
    } catch (error) {
      throw new Error(`Error marking notification as read: ${error.message}`);
    }
  }
}
