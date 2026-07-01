import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { prisma } from '../config/database.js';
import type { Role } from '@aone/shared';

export interface AuthPayload {
  sub: string;
  email: string;
  role: Role;
  branchId: string | null;
  businessId: string;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthPayload;
}

export function signAccessToken(payload: AuthPayload): string {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.accessExpiresIn as jwt.SignOptions['expiresIn'],
  });
}

export function signRefreshToken(userId: string): string {
  return jwt.sign({ sub: userId }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiresIn as jwt.SignOptions['expiresIn'],
  });
}

export async function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Token missing' });
    return;
  }

  try {
    const token = header.slice(7);
    const decoded = jwt.verify(token, config.jwt.secret) as AuthPayload;
    const user = await prisma.user.findUnique({ where: { id: decoded.sub } });
    if (!user || !user.isActive) {
      res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid session' });
      return;
    }
    req.user = {
      sub: user.id,
      email: user.email,
      role: user.role as Role,
      branchId: user.branchId,
      businessId: user.businessId,
    };
    next();
  } catch {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Invalid or expired token' });
  }
}

export function requireRole(...roles: Role[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ error: 'FORBIDDEN', message: 'Insufficient permissions' });
      return;
    }
    next();
  };
}

/** Manager queries always scoped to token branchId — never trust client param */
export function resolveBranchScope(
  user: AuthPayload,
  requestedBranchId?: string | null,
): string | null {
  if (user.role === 'SUPER_ADMIN') {
    return requestedBranchId ?? null;
  }
  return user.branchId;
}

export function branchScope(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  if (!req.user) {
    res.status(401).json({ error: 'UNAUTHORIZED', message: 'Not authenticated' });
    return;
  }

  const clientBranchId = req.query.branchId as string | undefined;
  if (req.user.role === 'MANAGER' && clientBranchId && clientBranchId !== req.user.branchId) {
    res.status(403).json({ error: 'FORBIDDEN', message: 'Cross-branch access denied' });
    return;
  }

  (req as AuthenticatedRequest & { scopedBranchId: string | null }).scopedBranchId =
    resolveBranchScope(req.user, clientBranchId);
  next();
}
