/* TypeScript types */
export type User = {
  id: string;
  name: string;
  email: string;
  profileInfo: string;
};

export type Project = {
  id: string;
  userId: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  milestones: string[];
};

export type Skill = {
  id: string;
  userId: string;
  skillName: string;
  proficiencyLevel: number;
};