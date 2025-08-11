import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  it('should get and update user profile', async () => {
    const userRes = await request(app).get('/api/users/1');
    expect(userRes.statusCode).toEqual(200);

    const updateRes = await request(app).put('/api/users/1').send({
      name: 'Updated Name'
    });
    expect(updateRes.statusCode).toEqual(200);
    expect(updateRes.body.name).toBe('Updated Name');
  });
});