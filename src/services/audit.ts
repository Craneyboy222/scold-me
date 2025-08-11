import { AuditLog } from '../models/auditLog';

export const logSecurityEvent = async (userId: string, action: string, details: string) => {
  await AuditLog.create({ userId, action, details, timestamp: new Date() });
};