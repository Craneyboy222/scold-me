import * as redis from 'redis';
import { promisify } from 'util';
import { logger } from '../utils/logger';

const client = redis.createClient();
const getAsync = promisify(client.get).bind(client);
const setAsync = promisify(client.set).bind(client);

export class CacheService {
  async get(key: string) {
    try {
      return await getAsync(key);
    } catch (error) {
      logger.error(`Cache get error: ${error.message}`);
      throw error;
    }
  }

  async set(key: string, value: string, expiry: number) {
    try {
      await setAsync(key, value, 'EX', expiry);
    } catch (error) {
      logger.error(`Cache set error: ${error.message}`);
      throw error;
    }
  }
}