import { prisma } from '../prisma/client';

export const galleryRepository = {
  create: (data: any) => prisma.gallery.create({ data }),
  listByUser: (userId: string) => prisma.gallery.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
  update: (id: string, data: any) => prisma.gallery.update({ where: { id }, data }),
  delete: (id: string) => prisma.gallery.delete({ where: { id } }),
};
