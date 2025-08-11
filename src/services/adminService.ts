import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { Role } from '../models/Role';
import { logger } from '../utils/logger';

export class AdminService {
  async grantRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleName } = req.body;
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      const role = await Role.findOne({ where: { name: roleName } });
      if (!role) {
        return res.status(404).json({ message: 'Role not found' });
      }
      user.roles.push(role);
      await user.save();
      res.status(200).json({ message: 'Role granted successfully' });
    } catch (error) {
      logger.error(`Error in grantRole: ${error.message}`);
      next(error);
    }
  }

  async revokeRole(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, roleName } = req.body;
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.roles = user.roles.filter(role => role.name !== roleName);
      await user.save();
      res.status(200).json({ message: 'Role revoked successfully' });
    } catch (error) {
      logger.error(`Error in revokeRole: ${error.message}`);
      next(error);
    }
  }
}