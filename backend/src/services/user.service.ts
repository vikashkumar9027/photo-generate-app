import { prisma } from '../prisma/client';
import { randomUUID } from 'crypto';

export const userService = {
  async createPasswordResetToken(userId: string) {
    const token = randomUUID();
    await prisma.passwordReset.upsert({
      where: { userId },
      create: { userId, token, expiresAt: new Date(Date.now() + 1000 * 60 * 60) },
      update: { token, expiresAt: new Date(Date.now() + 1000 * 60 * 60) },
    });
    return token;
  },

  async verifyResetToken(token: string) {
    return prisma.passwordReset.findFirst({
      where: { token, expiresAt: { gt: new Date() } },
    });
  },
};
