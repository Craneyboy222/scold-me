import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { createProduct, getProductById, updateProduct, deleteProduct } from '../controllers/productController';
import { Product } from '../models/Product';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send({ error: 'Something went wrong!' });
};

// Request validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products - Retrieve all products
router.get('/', verifyToken, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.findAll();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// POST /api/products - Create a new product
router.post('/',
  verifyToken,
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
});

// GET /api/products/:id - Retrieve product by ID
router.get('/:id',
  verifyToken,
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await getProductById(req.params.id);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (err) {
      next(err);
    }
});

// PUT /api/products/:id - Update product by ID
router.put('/:id',
  verifyToken,
  param('id').isInt(),
  body('name').isString().notEmpty().optional(),
  body('description').isString().optional(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const updatedProduct = await updateProduct(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(updatedProduct);
    } catch (err) {
      next(err);
    }
});

// DELETE /api/products/:id - Delete product by ID
router.delete('/:id',
  verifyToken,
  param('id').isInt(),
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deleted = await deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (err) {
      next(err);
    }
});

// Use error handler middleware
router.use(errorHandler);

export default router;
