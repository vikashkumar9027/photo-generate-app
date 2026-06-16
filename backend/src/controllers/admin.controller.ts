import { Router } from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware';
import { prisma } from '../prisma/client';

export const adminRouter = Router();
adminRouter.use(authMiddleware, adminMiddleware);

adminRouter.get('/users', async (req, res) => {
  const users = await prisma.user.findMany({ include: { subscription: true, profile: true } });
  res.json({ users });
});

adminRouter.get('/analytics', async (req, res) => {
  const totalUsers = await prisma.user.count();
  const totalRevenue = await prisma.payment.aggregate({ _sum: { amount: true } });
  const activeSubscriptions = await prisma.subscription.count({ where: { status: 'ACTIVE' } });
  res.json({ totalUsers, totalRevenue: totalRevenue._sum.amount || 0, activeSubscriptions });
});

adminRouter.put('/users/:userId/credits', async (req, res) => {
  const { userId } = req.params;
  const { amount } = req.body;
  await prisma.user.update({ where: { id: userId }, data: { credits: amount } });
  res.json({ message: 'Credits updated' });
});
