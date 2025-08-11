import { PrismaClient } from '@prisma/client';

const seedOrders = async (prisma: PrismaClient) => {
  await prisma.resources.createMany({
    data: [
      { title: 'Resource One', description: 'Learning material 1', url: 'http://example.com/1', category: 'Education' },
      { title: 'Resource Two', description: 'Learning material 2', url: 'http://example.com/2', category: 'Development' },
    ],
    skipDuplicates: true,
  });
};

export default seedOrders;