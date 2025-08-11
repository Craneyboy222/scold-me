import { login, register } from '../services/auth';

describe('Authentication Service', () => {
  it('should register a new user', async () => {
    const result = await register('test@example.com', 'password123');
    expect(result).toHaveProperty('id');
  });

  it('should login an existing user', async () => {
    const result = await login('test@example.com', 'password123');
    expect(result).toHaveProperty('token');
  });
});