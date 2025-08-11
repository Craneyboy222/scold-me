/* Common types */

/**
 * Represents the status of a project.
 */
export type ProjectStatus = 'active' | 'completed' | 'on_hold';

/**
 * Represents the status of a collaboration.
 */
export type CollaborationStatus = 'pending' | 'accepted' | 'rejected';

/**
 * Represents different categories of resources.
 */
export type ResourceCategory = 'tutorial' | 'documentation' | 'video' | 'article';

/**
 * Represents a milestone within a project.
 */
export interface Milestone {
  id: number;
  projectId: number;
  title: string;
  description: string;
  isCompleted: boolean;
}