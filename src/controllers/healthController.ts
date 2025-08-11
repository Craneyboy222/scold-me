import { Request, Response } from 'express';

class HealthController {
  checkHealth(req: Request, res: Response) {
    res.status(200).json({ status: 'OK' });
  }
}

export const healthController = new HealthController();