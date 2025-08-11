export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  profile_info: string;
}

export interface Project {
  id: number;
  user_id: number;
  title: string;
  description: string;
  status: string;
  milestones: string;
}

export interface Skill {
  id: number;
  user_id: number;
  skill_name: string;
  proficiency_level: string;
}

export interface Collaboration {
  id: number;
  project_id: number;
  user_id: number;
  role: string;
  status: string;
}

export interface Resource {
  id: number;
  title: string;
  description: string;
  url: string;
  category: string;
}

export interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  content: string;
  timestamp: Date;
}

export interface Notification {
  id: number;
  user_id: number;
  message: string;
  timestamp: Date;
  read_status: boolean;
}