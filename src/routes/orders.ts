import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { OrderService } from '../services/OrderService';
import { Order } from '../models/Order';

const router = express.Router();

// Initialize OrderService
const orderService = new OrderService();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
};

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route for creating a new order
router.post(
  '/orders',
  verifyToken,
  body('userId').isInt(),
  body('projectId').isInt(),
  body('quantity').isInt({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId, projectId, quantity } = req.body;
      const order: Order = await orderService.createOrder({ userId, projectId, quantity });
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Route for retrieving an order by ID
router.get(
  '/orders/:id',
  verifyToken,
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await orderService.getOrderById(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      next(error);
    }
  }
);

// Route for updating an order by ID
router.put(
  '/orders/:id',
  verifyToken,
  param('id').isInt(),
  body('quantity').optional().isInt({ min: 1 }),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const updates = req.body;
      const updatedOrder = await orderService.updateOrder(orderId, updates);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(updatedOrder);
    } catch (error) {
      next(error);
    }
  }
);

// Route for deleting an order by ID
router.delete(
  '/orders/:id',
  verifyToken,
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const deleted = await orderService.deleteOrder(orderId);
      if (!deleted) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
);

// Apply error handler middleware
router.use(errorHandler);

export default router;
