import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../prisma/client';

export const userRouter = Router();
userRouter.use(authMiddleware);

userRouter.get('/me', async (req: AuthRequest, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId! },
    include: { profile: true, subscription: true, settings: true },
  });
  res.json({ user });
});

userRouter.put('/profile', async (req: AuthRequest, res: Response) => {
  const profile = await prisma.profile.upsert({
    where: { userId: req.userId! },
    create: { userId: req.userId!, ...req.body },
    update: { ...req.body },
  });
  res.json({ profile });
});

userRouter.get('/dashboard', async (req: AuthRequest, res: Response) => {
  const [credits, recent, transactions] = await Promise.all([
    prisma.credit.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.imageGeneration.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: 'desc' }, take: 5 }),
    prisma.transaction.findMany({ where: { userId: req.userId! }, orderBy: { createdAt: 'desc' }, take: 5 }),
  ]);
  res.json({ credits, recent, transactions });
});
