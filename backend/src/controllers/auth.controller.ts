import { Router, Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { prisma } from '../prisma/client';
import { signJwt } from '../utils/jwt';
import { emailService } from '../services/email.service';
import { userService } from '../services/user.service';

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

const resetPasswordSchema = z.object({
  token: z.string(),
  password: z.string().min(8).max(128),
});

authRouter.post('/register', async (req: Request, res: Response) => {
  const { name, email, password } = registerSchema.parse(req.body);
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashed,
      subscription: { create: {} },
      settings: { create: {} },
    },
  });

  const token = signJwt({ userId: user.id, role: user.role });
  await emailService.sendVerificationEmail(user.email, user.name);

  res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

authRouter.post('/login', async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signJwt({ userId: user.id, role: user.role });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

authRouter.post('/forgot-password', async (req: Request, res: Response) => {
  const { email } = forgotPasswordSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(200).json({ message: 'If the email exists, we have sent a reset link' });
  }

  await userService.createPasswordResetToken(user.id);
  await emailService.sendResetPasswordEmail(user.email, user.name);
  res.status(200).json({ message: 'Password reset link sent' });
});

authRouter.post('/reset-password', async (req: Request, res: Response) => {
  const { token, password } = resetPasswordSchema.parse(req.body);
  const reset = await userService.verifyResetToken(token);
  if (!reset) {
    return res.status(400).json({ message: 'Invalid or expired reset token' });
  }
  const hashed = await bcrypt.hash(password, 12);
  await prisma.user.update({ where: { id: reset.userId }, data: { password: hashed } });
  res.status(200).json({ message: 'Password has been updated' });
});
