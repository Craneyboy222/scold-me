import request from 'supertest';
import app from '../app';

describe('Authentication Integration Tests', () => {
  it('should register and login a user', async () => {
    await request(app).post('/api/users').send({
      name: 'Integration User', email: 'integration@example.com', password: 'password123'
    });

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'integration@example.com', password: 'password123'
    });

    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body).toHaveProperty('token');
  });
});