import { pool } from '../src/db';
import { createUser, getUserById, deleteUser } from '../src/services/userService';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await pool.query('BEGIN');
  });

  afterAll(async () => {
    await pool.query('ROLLBACK');
    await pool.end();
  });

  test('should create a new user', async () => {
    const user = await createUser('test@example.com', 'Test User', 'password123');
    expect(user).toHaveProperty('id');
  });

  test('should retrieve user by ID', async () => {
    const user = await createUser('test2@example.com', 'Another User', 'password123');
    const fetchedUser = await getUserById(user.id);
    expect(fetchedUser.email).toBe('test2@example.com');
  });

  test('should delete user by ID', async () => {
    const user = await createUser('test3@example.com', 'Delete User', 'password123');
    await deleteUser(user.id);
    const fetchedUser = await getUserById(user.id);
    expect(fetchedUser).toBeNull();
  });
});