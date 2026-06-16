import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { aiService } from '../services/ai.service';

export const aiRouter = Router();
aiRouter.use(authMiddleware);

aiRouter.post('/enhance', async (req: AuthRequest, res: Response) => {
  const result = await aiService.enhanceImage(req.userId!, req.body);
  res.json(result);
});

aiRouter.post('/text-to-image', async (req: AuthRequest, res: Response) => {
  const result = await aiService.textToImage(req.userId!, req.body);
  res.json(result);
});

aiRouter.post('/image-to-image', async (req: AuthRequest, res: Response) => {
  const result = await aiService.imageToImage(req.userId!, req.body);
  res.json(result);
});

aiRouter.post('/inpaint', async (req: AuthRequest, res: Response) => {
  const result = await aiService.inpaint(req.userId!, req.body);
  res.json(result);
});

aiRouter.post('/video-from-text', async (req: AuthRequest, res: Response) => {
  const result = await aiService.textToVideo(req.userId!, req.body);
  res.json(result);
});

aiRouter.post('/video-from-image', async (req: AuthRequest, res: Response) => {
  const result = await aiService.imageToVideo(req.userId!, req.body);
  res.json(result);
});
