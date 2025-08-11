import { exec } from 'child_process';
import { logger } from '../utils/logger';

export class BackupService {
  scheduleBackup(interval: string) {
    setInterval(() => {
      this.performBackup();
    }, this.parseInterval(interval));
  }

  performBackup() {
    exec('pg_dump mydb > backup.sql', (error, stdout, stderr) => {
      if (error) {
        logger.error(`Backup error: ${error.message}`);
        return;
      }
      logger.info(`Backup successful: ${stdout}`);
    });
  }

  parseInterval(interval: string): number {
    // Convert interval string (e.g., '24h') to milliseconds
    const time = parseInt(interval.slice(0, -1), 10);
    const unit = interval.slice(-1);
    switch (unit) {
      case 'h': return time * 3600000;
      case 'd': return time * 86400000;
      default: return 0;
    }
  }
}