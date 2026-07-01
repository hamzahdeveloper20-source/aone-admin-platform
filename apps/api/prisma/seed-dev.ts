/**
 * Dev seed — sirf local testing ke liye
 * Chalao: npm run db:seed
 *
 * Pehli dafa empty DB par ek Super Admin banata hai.
 * Production par yeh script NA chalao.
 */
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.SEED_EMAIL ?? 'admin@aone.local').toLowerCase();
  const password = process.env.SEED_PASSWORD ?? 'Admin@12345';
  const name = process.env.SEED_NAME ?? 'Super Admin';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log('Seed skip — user pehle se maujood:', email);
    return;
  }

  const businessCount = await prisma.business.count();
  if (businessCount > 0) {
    console.log('Seed skip — business data pehle se hai (migration ya setup ho chuka)');
    return;
  }

  const business = await prisma.business.create({
    data: { name: 'A One Jewelry', currency: 'PKR', phone: '+92-300-0000000' },
  });

  const branch = await prisma.branch.create({
    data: { businessId: business.id, name: 'Main Branch', code: 'JM-1' },
  });

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.create({
    data: {
      businessId: business.id,
      branchId: null,
      email,
      name,
      role: 'SUPER_ADMIN',
      passwordHash,
    },
  });

  console.log('✓ Dev seed complete');
  console.log('  Email:', email);
  console.log('  Password:', password);
  console.log('  Branch:', branch.name, `(${branch.code})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
