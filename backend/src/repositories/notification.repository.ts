import { prisma } from '../prisma/client';

export const notificationRepository = {
  create: (data: any) => prisma.notification.create({ data }),
  listByUser: (userId: string) => prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
  markRead: (id: string) => prisma.notification.update({ where: { id }, data: { isRead: true } }),
};
