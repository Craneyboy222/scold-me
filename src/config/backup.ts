/* Backup configuration */
export const BACKUP_CONFIG = {
  schedule: '0 2 * * *', // Daily at 2 AM
  retentionPeriod: 30, // Keep backups for 30 days
  storageLocation: 's3://enterprise-app-backups',
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY || 'defaultKey',
  notificationEmail: 'admin@enterpriseapp.com'
};