import { query } from './database';

export const seedDatabase = async (seedData: any) => {
  try {
    for (const { queryText, params } of seedData) {
      await query(queryText, params);
    }
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Seeding failed', err);
  }
};