import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number) => {
  try {
    cache.set(key, value, ttl);
  } catch (error) {
    Logger.error(`Cache set error: ${error.message}`);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    Logger.error(`Cache get error: ${error.message}`);
    return null;
  }
};

export const delCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    Logger.error(`Cache delete error: ${error.message}`);
  }
};