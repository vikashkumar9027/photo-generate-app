import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { galleryRepository } from '../repositories/gallery.repository';

export const galleryRouter = Router();
galleryRouter.use(authMiddleware);

galleryRouter.get('/', async (req: AuthRequest, res: Response) => {
  const gallery = await galleryRepository.listByUser(req.userId!);
  res.json({ gallery });
});

galleryRouter.post('/', async (req: AuthRequest, res: Response) => {
  const item = await galleryRepository.create({
    userId: req.userId!,
    mediaType: req.body.mediaType,
    title: req.body.title,
    description: req.body.description,
    mediaUrl: req.body.mediaUrl,
    thumbnail: req.body.thumbnail,
  });
  res.status(201).json({ item });
});

galleryRouter.delete('/:id', async (req: any, res) => {
  await galleryRepository.delete(req.params.id);
  res.status(204).send();
});
