import { exec } from 'child_process';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump $DATABASE_URL -f ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      console.error('Backup failed', stderr);
    } else {
      console.log('Backup completed successfully', stdout);
    }
  });
};