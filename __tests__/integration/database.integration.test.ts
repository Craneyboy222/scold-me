import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  it('should create and retrieve a user via API', async () => {
    const userResponse = await request(app)
      .post('/api/users')
      .send({ email: 'test_integration@example.com', name: 'Integration User', password: 'password123' })
      .expect(201);

    const userId = userResponse.body.id;
    const fetchResponse = await request(app)
      .get(`/api/users/${userId}`)
      .expect(200);
    expect(fetchResponse.body.email).toBe('test_integration@example.com');
  });

  it('should handle project creation and fetching', async () => {
    const projectResponse = await request(app)
      .post('/api/projects')
      .send({ user_id: 1, title: 'Test Project', description: 'A test project', status: 'active' })
      .expect(201);

    const projectId = projectResponse.body.id;
    const fetchResponse = await request(app)
      .get(`/api/projects/${projectId}`)
      .expect(200);
    expect(fetchResponse.body.title).toBe('Test Project');
  });
});