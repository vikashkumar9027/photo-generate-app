import { Router, Request, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { paymentService } from '../services/payment.service';

export const paymentRouter = Router();

paymentRouter.post('/webhook/stripe', async (req: Request, res: Response) => {
  const event = await paymentService.handleStripeWebhook(req);
  res.json(event);
});

paymentRouter.post('/webhook/razorpay', async (req: Request, res: Response) => {
  const event = await paymentService.handleRazorpayWebhook(req);
  res.json({ received: true });
});

paymentRouter.use(authMiddleware);

paymentRouter.post('/stripe/create-session', async (req: AuthRequest, res: Response) => {
  const session = await paymentService.createStripeSession(req.userId!, req.body);
  res.json(session);
});

paymentRouter.post('/razorpay/create-order', async (req: AuthRequest, res: Response) => {
  const order = await paymentService.createRazorpayOrder(req.userId!, req.body);
  res.json(order);
});
