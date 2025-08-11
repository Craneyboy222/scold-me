export interface UserRepository {
  getUserById(id: number): Promise<User | null>;
  createUser(user: User): Promise<void>;
  updateUser(id: number, user: Partial<User>): Promise<void>;
  deleteUser(id: number): Promise<void>;
}

export interface ProjectRepository {
  getProjectById(id: number): Promise<Project | null>;
  createProject(project: Project): Promise<void>;
  updateProject(id: number, project: Partial<Project>): Promise<void>;
  deleteProject(id: number): Promise<void>;
}