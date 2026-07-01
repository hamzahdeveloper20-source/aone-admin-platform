import { prisma } from '../config/database.js';
import { hashPassword } from './authService.js';
import type { SetupBootstrapRequest } from '@aone/shared';

export async function getSetupStatus() {
  const [businessCount, branchCount, userCount] = await Promise.all([
    prisma.business.count(),
    prisma.branch.count(),
    prisma.user.count(),
  ]);

  const needsSetup = !(businessCount >= 1 && branchCount >= 1 && userCount >= 1);
  return { needsSetup, businessCount, branchCount, userCount };
}

export async function bootstrapSetup(data: SetupBootstrapRequest) {
  const status = await getSetupStatus();
  if (!status.needsSetup) {
    throw new Error('SETUP_ALREADY_COMPLETE');
  }

  const email = data.adminEmail.trim().toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new Error('EMAIL_EXISTS');

  return prisma.$transaction(async (tx) => {
    const business = await tx.business.create({
      data: {
        name: data.businessName,
        phone: data.shopPhone,
        currency: data.currency ?? 'PKR',
      },
    });

    const branch = await tx.branch.create({
      data: {
        businessId: business.id,
        name: data.branchName,
        code: data.branchCode,
        address: data.branchAddress,
      },
    });

    const user = await tx.user.create({
      data: {
        businessId: business.id,
        branchId: null,
        email,
        name: data.adminName?.trim() || email.split('@')[0],
        role: 'SUPER_ADMIN',
        passwordHash: await hashPassword(data.adminPassword),
      },
    });

    return { business, branch, user };
  });
}
