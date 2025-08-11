import { logger } from '../utils/logger';
import { db } from '../database';

export class AnalyticsService {
  async trackUserActivity(userId: string, activity: string) {
    try {
      await db('user_activities').insert({ user_id: userId, activity, timestamp: new Date() });
    } catch (error) {
      logger.error(`Error in trackUserActivity: ${error.message}`);
    }
  }

  async getUserStats(userId: string) {
    try {
      const stats = await db('user_activities').where({ user_id: userId }).count('activity as activity_count');
      return stats;
    } catch (error) {
      logger.error(`Error in getUserStats: ${error.message}`);
      throw error;
    }
  }
}