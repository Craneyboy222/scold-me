import * as Bull from 'bull';
import { logger } from '../utils/logger';

const jobQueue = new Bull('jobQueue');

export class QueueService {
  addJob(jobName: string, data: any) {
    try {
      jobQueue.add(jobName, data);
    } catch (error) {
      logger.error(`Error adding job: ${error.message}`);
    }
  }

  processJobs() {
    jobQueue.process(async (job) => {
      try {
        // Process job
        logger.info(`Processing job ${job.id}`);
      } catch (error) {
        logger.error(`Error processing job ${job.id}: ${error.message}`);
      }
    });
  }
}