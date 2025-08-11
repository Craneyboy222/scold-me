import { PrismaClient } from '@prisma/client';
import seedUsers from './seed/users';
import seedProjects from './seed/projects';
import seedOrders from './seed/orders';

const prisma = new PrismaClient();

async function main() {
  await seedUsers(prisma);
  await seedProjects(prisma);
  await seedOrders(prisma);
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });