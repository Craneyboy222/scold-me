import { getUserById, updateUser } from '../services/user';

describe('User Service', () => {
  it('should retrieve user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toHaveProperty('name');
  });

  it('should update user profile', async () => {
    const updatedUser = await updateUser(1, { name: 'New Name' });
    expect(updatedUser.name).toBe('New Name');
  });
});