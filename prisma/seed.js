import bcrypt from 'bcryptjs';
import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@example.com';
  const exists = await prisma.user.findUnique({ where: { email } });
  if (!exists) {
    await prisma.user.create({
      data: {
        name: 'Admin User',
        email,
        passwordHash: await bcrypt.hash('admin123', 10),
        role: Role.ADMIN,
        emailVerified: true
      }
    });
    console.log('Seeded admin@example.com / admin123');
  }
}
main().finally(async()=>prisma.$disconnect());
