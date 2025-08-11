import { createTestUser, createTestProject } from './helpers';

export const userFixture = async () => {
  return await createTestUser('fixture@example.com', 'Fixture User');
};

export const projectFixture = async (userId: number) => {
  return await createTestProject(userId, 'Fixture Project');
};