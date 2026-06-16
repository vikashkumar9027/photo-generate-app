import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { authRouter } from './controllers/auth.controller';
import { userRouter } from './controllers/user.controller';
import { aiRouter } from './controllers/ai.controller';
import { paymentRouter } from './controllers/payment.controller';
import { adminRouter } from './controllers/admin.controller';
import { settingsRouter } from './controllers/settings.controller';
import { notificationRouter } from './controllers/notification.controller';
import { galleryRouter } from './controllers/gallery.controller';
import { errorHandler } from './middleware/error.middleware';
import { logger } from './utils/logger';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/ai', aiRouter);
app.use('/api/payments', paymentRouter);
app.use('/api/admin', adminRouter);
app.use('/api/notifications', notificationRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/settings', settingsRouter);

app.use(errorHandler);

app.listen(port, () => {
  logger.info(`Backend started on port ${port}`);
});
