/* Database types */

/**
 * Represents a project in the database.
 */
export interface Project {
  id: number;
  userId: number;
  title: string;
  description: string;
  status: ProjectStatus;
  milestones: Milestone[];
}

/**
 * Represents a collaboration entry.
 */
export interface Collaboration {
  id: number;
  projectId: number;
  userId: number;
  role: string;
  status: CollaborationStatus;
}

/**
 * Represents a resource in the resource library.
 */
export interface Resource {
  id: number;
  title: string;
  description: string;
  url: string;
  category: ResourceCategory;
}

/**
 * Represents a message between users.
 */
export interface Message {
  id: number;
  senderId: number;
  receiverId: number;
  content: string;
  timestamp: Date;
}

/**
 * Represents a notification for a user.
 */
export interface Notification {
  id: number;
  userId: number;
  message: string;
  timestamp: Date;
  readStatus: boolean;
}