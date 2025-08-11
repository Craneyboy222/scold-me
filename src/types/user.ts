/* User types */

/**
 * Represents a user in the application.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  profileInfo: ProfileInfo;
}

/**
 * Additional profile information for a user.
 */
export interface ProfileInfo {
  bio?: string;
  avatarUrl?: string;
  skills: Skill[];
  projects: Project[];
}

/**
 * Represents a user's skill.
 */
export interface Skill {
  id: number;
  userId: number;
  skillName: string;
  proficiencyLevel: number; // 1 to 10 scale
}