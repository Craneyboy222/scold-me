export const createTestUser = async (email: string, name: string) => {
  // Function to create test user
  return { id: Math.floor(Math.random() * 1000), email, name };
};

export const createTestProject = async (userId: number, title: string) => {
  // Function to create test project
  return { id: Math.floor(Math.random() * 1000), userId, title };
};