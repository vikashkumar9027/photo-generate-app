import { prisma } from '../prisma/client';

export const paymentRepository = {
  create: (data: any) => prisma.payment.create({ data }),
  findByProviderPaymentId: (providerPaymentId: string) => prisma.payment.findFirst({ where: { providerPaymentId } }),
};
