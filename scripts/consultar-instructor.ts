import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const instructor = await prisma.user.findUnique({
    where: { email: 'halisoninstruptor@gmail.com' },
    select: {
      id: true,
      email: true,
      rol: true,
      activo: true
    }
  });

  console.log('DATOS DEL INSTRUCTOR:');
  console.log(instructor);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
