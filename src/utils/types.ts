export type User = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  profile_info: string;
};

export type Project = {
  id: number;
  user_id: number;
  title: string;
  description: string;
  status: string;
  milestones: string;
};

// Add more types as needed