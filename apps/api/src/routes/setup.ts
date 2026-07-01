import { Router } from 'express';
import { z } from 'zod';
import * as setupService from '../services/setupService.js';

const bootstrapSchema = z.object({
  businessName: z.string().min(2),
  branchName: z.string().min(2),
  branchCode: z.string().min(1),
  branchAddress: z.string().optional(),
  adminName: z.string().min(2).optional(),
  adminEmail: z.string().email(),
  adminPassword: z.string().min(8),
  shopPhone: z.string().optional(),
  currency: z.string().optional(),
});

export const setupRouter = Router();

setupRouter.get('/status', async (_req, res, next) => {
  try {
    const status = await setupService.getSetupStatus();
    res.json({ needsSetup: status.needsSetup });
  } catch (err) {
    next(err);
  }
});

setupRouter.post('/bootstrap', async (req, res, next) => {
  try {
    const body = bootstrapSchema.parse(req.body);
    const result = await setupService.bootstrapSetup(body);
    res.status(201).json({
      ok: true,
      businessId: result.business.id,
      branchId: result.branch.id,
      userId: result.user.id,
    });
  } catch (err) {
    if (err instanceof Error && err.message === 'SETUP_ALREADY_COMPLETE') {
      res.status(403).json({
        error: 'SETUP_COMPLETE',
        message: 'Setup pehle hi ho chuka hai — login karein',
      });
      return;
    }
    if (err instanceof Error && err.message === 'EMAIL_EXISTS') {
      res.status(409).json({ error: 'EMAIL_EXISTS', message: 'Yeh email pehle se maujood hai' });
      return;
    }
    next(err);
  }
});
