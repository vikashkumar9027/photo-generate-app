import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { notificationRepository } from '../repositories/notification.repository';

export const notificationRouter = Router();
notificationRouter.use(authMiddleware);

notificationRouter.get('/', async (req: AuthRequest, res: Response) => {
  const notifications = await notificationRepository.listByUser(req.userId!);
  res.json({ notifications });
});

notificationRouter.put('/:id/read', async (req: AuthRequest, res: Response) => {
  const notification = await notificationRepository.markRead(req.params.id);
  res.json({ notification });
});
