/* Security configuration */
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

export const applySecurityMiddleware = (app) => {
  app.use(helmet());
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // Limit each IP to 100 requests per windowMs
  });
  app.use(limiter);
};