import { seedDatabase } from '../utils/seeding';

const seedData = [
  {
    queryText: 'INSERT INTO users (name, email, password_hash, profile_info) VALUES ($1, $2, $3, $4)',
    params: ['John Doe', 'john@example.com', 'hashed_password', '{}']
  },
  {
    queryText: 'INSERT INTO projects (user_id, title, description, status, milestones) VALUES ($1, $2, $3, $4, $5)',
    params: [1, 'Project Title', 'Project Description', 'active', '{}']
  }
  // Add more seed data as needed
];

export const runSeeding = async () => {
  await seedDatabase(seedData);
};