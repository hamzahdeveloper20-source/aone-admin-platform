import bcrypt from 'bcrypt';
import crypto from 'node:crypto';
import { prisma } from '../config/database.js';
import { config } from '../config/env.js';
import {
  signAccessToken,
  signRefreshToken,
  type AuthPayload,
} from '../middleware/auth.js';
import type { AuthUser } from '@aone/shared';

function toAuthUser(user: {
  id: string;
  email: string;
  name: string;
  role: string;
  branchId: string | null;
}): AuthUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as AuthUser['role'],
    branchId: user.branchId,
  };
}

function buildPayload(user: {
  id: string;
  email: string;
  role: string;
  branchId: string | null;
  businessId: string;
}): AuthPayload {
  return {
    sub: user.id,
    email: user.email,
    role: user.role as AuthPayload['role'],
    branchId: user.branchId,
    businessId: user.businessId,
  };
}

export async function login(email: string, password: string) {
  const normalized = email.trim().toLowerCase();
  const user = await prisma.user.findUnique({ where: { email: normalized } });
  if (!user || !user.isActive) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new Error('INVALID_CREDENTIALS');

  const payload = buildPayload(user);
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(user.id);
  const tokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  await prisma.refreshToken.create({
    data: { userId: user.id, tokenHash, expiresAt },
  });

  return { accessToken, refreshToken, user: toAuthUser(user) };
}

export async function getMe(userId: string): Promise<AuthUser | null> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user ? toAuthUser(user) : null;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, config.bcryptRounds);
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string,
): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error('USER_NOT_FOUND');

  const valid = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!valid) throw new Error('INVALID_CREDENTIALS');

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(newPassword) },
  });
}

export async function logout(userId: string): Promise<void> {
  await prisma.refreshToken.deleteMany({ where: { userId } });
}
