import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { authenticate, type AuthenticatedRequest } from '../middleware/auth.js';
import * as authService from '../services/authService.js';

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: 'RATE_LIMIT', message: 'Too many login attempts' },
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(8),
});

export const authRouter = Router();

authRouter.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body);
    const result = await authService.login(body.email, body.password);
    res.json({
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'INVALID_CREDENTIALS') {
      res.status(401).json({
        error: 'INVALID_CREDENTIALS',
        message: 'Email ya password galat hai',
      });
      return;
    }
    next(err);
  }
});

authRouter.get('/me', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await authService.getMe(req.user!.sub);
    if (!user) {
      res.status(404).json({ error: 'NOT_FOUND', message: 'User not found' });
      return;
    }
    res.json({ user });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/logout', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    await authService.logout(req.user!.sub);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/change-password', authenticate, async (req: AuthenticatedRequest, res, next) => {
  try {
    const body = changePasswordSchema.parse(req.body);
    await authService.changePassword(
      req.user!.sub,
      body.currentPassword,
      body.newPassword,
    );
    res.json({ ok: true, message: 'Password updated' });
  } catch (err) {
    if (err instanceof Error && err.message === 'INVALID_CREDENTIALS') {
      res.status(401).json({ error: 'INVALID_CREDENTIALS', message: 'Current password galat hai' });
      return;
    }
    next(err);
  }
});

// Stub — email integration baad mein
authRouter.post('/forgot-password', (_req, res) => {
  res.json({ ok: true, message: 'If email exists, reset link will be sent (stub)' });
});

authRouter.post('/reset-password', (_req, res) => {
  res.json({ ok: true, message: 'Password reset stub' });
});

authRouter.post('/refresh', (_req, res) => {
  res.status(501).json({ error: 'NOT_IMPLEMENTED', message: 'Refresh token — coming in M4' });
});
