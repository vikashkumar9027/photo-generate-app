import { prisma } from '../prisma/client';

export const generationRepository = {
  createImage: (data: any) => prisma.imageGeneration.create({ data }),
  createVideo: (data: any) => prisma.videoGeneration.create({ data }),
  updateImage: (id: string, data: any) => prisma.imageGeneration.update({ where: { id }, data }),
  updateVideo: (id: string, data: any) => prisma.videoGeneration.update({ where: { id }, data }),
  recentImages: (userId: string) => prisma.imageGeneration.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 10 }),
  recentVideos: (userId: string) => prisma.videoGeneration.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 10 }),
};
