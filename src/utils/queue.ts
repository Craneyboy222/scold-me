import { Queue, Worker, QueueScheduler } from 'bullmq';
import { Logger } from './logger';

const connection = { host: 'localhost', port: 6379 };

export const initQueue = (queueName: string) => {
  try {
    const queue = new Queue(queueName, { connection });
    new QueueScheduler(queueName, { connection });
    return queue;
  } catch (error) {
    Logger.error(`Queue initialization error: ${error.message}`);
    return null;
  }
};

export const addJob = async (queue: Queue, jobName: string, data: any) => {
  try {
    await queue.add(jobName, data);
  } catch (error) {
    Logger.error(`Queue add job error: ${error.message}`);
  }
};

export const processQueue = (queueName: string, processor: Function) => {
  try {
    new Worker(queueName, processor, { connection });
  } catch (error) {
    Logger.error(`Queue processing error: ${error.message}`);
  }
};