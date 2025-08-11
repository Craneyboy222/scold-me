import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, Project, Resource } from '../models';

const adminRouter = express.Router();

// Middleware for admin authentication
const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Access denied, no token provided' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Access forbidden: Admins only' });
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(400).json({ error: 'Invalid token' });
  }
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Server error' });
};

// Validation middleware
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin route to get all users
adminRouter.get('/users', authenticateAdmin, async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Admin route to delete a user by ID
adminRouter.delete('/users/:id', [
  authenticateAdmin,
  param('id').isInt().withMessage('User ID must be an integer'),
  validate
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    await User.destroy({ where: { id: userId } });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// Admin route to get all projects
adminRouter.get('/projects', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

// Admin route to delete a project by ID
adminRouter.delete('/projects/:id', [
  authenticateAdmin,
  param('id').isInt().withMessage('Project ID must be an integer'),
  validate
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projectId = parseInt(req.params.id, 10);
    await Project.destroy({ where: { id: projectId } });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

// Admin route to get all resources
adminRouter.get('/resources', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resources = await Resource.findAll();
    res.json(resources);
  } catch (err) {
    next(err);
  }
});

// Admin route to delete a resource by ID
adminRouter.delete('/resources/:id', [
  authenticateAdmin,
  param('id').isInt().withMessage('Resource ID must be an integer'),
  validate
], async (req: Request, res: Response, next: NextFunction) => {
  try {
    const resourceId = parseInt(req.params.id, 10);
    await Resource.destroy({ where: { id: resourceId } });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

adminRouter.use(errorHandler);

export default adminRouter;
