import express, { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { body, param, validationResult } from 'express-validator';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Express router
const router = express.Router();

// Middleware for authenticating JWT tokens
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET as string, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Order type definition
interface Order {
  id: number;
  user_id: number;
  item_name: string;
  quantity: number;
  price: number;
  status: string;
}

// Error handler middleware
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateOrder = [
  body('item_name').isString(),
  body('quantity').isInt({ gt: 0 }),
  body('price').isFloat({ gt: 0 }),
];

// GET /api/orders - Retrieve all orders
router.get('/api/orders', authenticateToken, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM orders WHERE user_id = $1', [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// POST /api/orders - Create a new order
router.post('/api/orders', authenticateToken, validateOrder, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { item_name, quantity, price } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO orders (user_id, item_name, quantity, price, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.id, item_name, quantity, price, 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// GET /api/orders/:id - Retrieve order by ID
router.get('/api/orders/:id', authenticateToken, param('id').isInt(), async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM orders WHERE id = $1 AND user_id = $2', [id, req.user.id]);
    if (result.rows.length === 0) return res.sendStatus(404);
    res.json(result.rows[0]);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// PUT /api/orders/:id - Update order by ID
router.put('/api/orders/:id', authenticateToken, param('id').isInt(), validateOrder, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;
  const { item_name, quantity, price } = req.body;

  try {
    const result = await pool.query(
      'UPDATE orders SET item_name = $1, quantity = $2, price = $3 WHERE id = $4 AND user_id = $5 RETURNING *',
      [item_name, quantity, price, id, req.user.id]
    );
    if (result.rows.length === 0) return res.sendStatus(404);
    res.json(result.rows[0]);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// DELETE /api/orders/:id - Delete order by ID
router.delete('/api/orders/:id', authenticateToken, param('id').isInt(), async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM orders WHERE id = $1 AND user_id = $2 RETURNING *', [id, req.user.id]);
    if (result.rows.length === 0) return res.sendStatus(404);
    res.json(result.rows[0]);
  } catch (err) {
    errorHandler(err, req, res, () => {});
  }
});

// Export the router
export default router;