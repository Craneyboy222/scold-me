import { Pool } from 'pg';

const pool = new Pool({
  max: 10, // Adjust based on server capabilities
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryWithOptimization = async (query, params) => {
  const client = await pool.connect();
  try {
    const result = await client.query(query, params);
    return result;
  } finally {
    client.release();
  }
};

export const setupIndices = async () => {
  const client = await pool.connect();
  try {
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_projects_user_id ON Projects(user_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON Messages(receiver_id)');
  } finally {
    client.release();
  }
};
