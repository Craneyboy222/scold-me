import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class AuthController {
  async register(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const token = await AuthService.register(req.body);
      res.status(201).json({ token });
    } catch (error) {
      logger.error('Error registering user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async login(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const token = await AuthService.login(req.body);
      if (!token) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      res.json({ token });
    } catch (error) {
      logger.error('Error logging in', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const authController = new AuthController();