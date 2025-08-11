import { Request, Response } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';

// Initialize PostgreSQL connection pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10),
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// TypeScript types
interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  profile_info: string;
}

interface Project {
  id: number;
  user_id: number;
  title: string;
  description: string;
  status: string;
  milestones: string;
}

// Utility function for error handling
const handleError = (res: Response, error: Error) => {
  console.error(error);
  res.status(500).json({ message: 'Internal Server Error' });
};

// Validate JWT and extract user id
const authenticateJWT = (req: Request, res: Response, next: Function) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Access Denied: No Token Provided!' });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: number };
    req.body.userId = decoded.id;
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid Token' });
  }
};

// Service to create a new project
export const createProject = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, status, milestones } = req.body;
  const userId = req.body.userId;

  try {
    const result = await pool.query(
      'INSERT INTO Projects (user_id, title, description, status, milestones) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [userId, title, description, status, milestones]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    handleError(res, error);
  }
};

// Service to get all projects
export const getAllProjects = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM Projects');
    res.status(200).json(result.rows);
  } catch (error) {
    handleError(res, error);
  }
};

// Service to get a project by ID
export const getProjectById = async (req: Request, res: Response) => {
  const projectId = parseInt(req.params.id, 10);
  if (isNaN(projectId)) {
    return res.status(400).json({ message: 'Invalid Project ID' });
  }

  try {
    const result = await pool.query('SELECT * FROM Projects WHERE id = $1', [projectId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project Not Found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    handleError(res, error);
  }
};

// Service to update a project by ID
export const updateProjectById = async (req: Request, res: Response) => {
  const projectId = parseInt(req.params.id, 10);
  if (isNaN(projectId)) {
    return res.status(400).json({ message: 'Invalid Project ID' });
  }

  const { title, description, status, milestones } = req.body;

  try {
    const result = await pool.query(
      'UPDATE Projects SET title = $1, description = $2, status = $3, milestones = $4 WHERE id = $5 RETURNING *',
      [title, description, status, milestones, projectId]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project Not Found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    handleError(res, error);
  }
};

// Service to delete a project by ID
export const deleteProjectById = async (req: Request, res: Response) => {
  const projectId = parseInt(req.params.id, 10);
  if (isNaN(projectId)) {
    return res.status(400).json({ message: 'Invalid Project ID' });
  }

  try {
    const result = await pool.query('DELETE FROM Projects WHERE id = $1 RETURNING *', [projectId]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Project Not Found' });
    }
    res.status(200).json({ message: 'Project Deleted Successfully' });
  } catch (error) {
    handleError(res, error);
  }
};
