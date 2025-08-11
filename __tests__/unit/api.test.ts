import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should retrieve all users', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('should create a new user', async () => {
    const res = await request(app).post('/api/users').send({
      name: 'Test User', email: 'testuser@example.com', password: 'password123'
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});