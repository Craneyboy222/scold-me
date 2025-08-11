import { PrismaClient } from '@prisma/client';

const seedUsers = async (prisma: PrismaClient) => {
  await prisma.users.createMany({
    data: [
      { name: 'John Doe', email: 'john.doe@example.com', password_hash: 'hashed_password_1', profile_info: {} },
      { name: 'Jane Smith', email: 'jane.smith@example.com', password_hash: 'hashed_password_2', profile_info: {} },
    ],
    skipDuplicates: true,
  });
};

export default seedUsers;