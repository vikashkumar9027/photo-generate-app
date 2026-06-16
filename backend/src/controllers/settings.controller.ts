import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../prisma/client';

export const settingsRouter = Router();
settingsRouter.use(authMiddleware);

settingsRouter.get('/', async (req: AuthRequest, res: Response) => {
  const settings = await prisma.settings.findUnique({ where: { userId: req.userId! } });
  res.json({ settings });
});

settingsRouter.put('/', async (req: AuthRequest, res: Response) => {
  const settings = await prisma.settings.upsert({
    where: { userId: req.userId! },
    create: { userId: req.userId!, ...req.body },
    update: { ...req.body },
  });
  res.json({ settings });
});
