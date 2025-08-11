import { PrismaClient } from '@prisma/client';

const seedProjects = async (prisma: PrismaClient) => {
  await prisma.projects.createMany({
    data: [
      { user_id: 1, title: 'Project Alpha', description: 'First project description', status: 'active', milestones: [] },
      { user_id: 2, title: 'Project Beta', description: 'Second project description', status: 'completed', milestones: [] },
    ],
    skipDuplicates: true,
  });
};

export default seedProjects;