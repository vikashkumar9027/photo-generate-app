import Stripe from 'stripe';
import Razorpay from 'razorpay';
import { paymentRepository } from '../repositories/payment.repository';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2022-11-15',
});

// Initialize Razorpay only when credentials are present to avoid runtime crashes
let razorpay: any = null;
const razorpayKey = process.env.RAZORPAY_KEY_ID;
const razorpaySecret = process.env.RAZORPAY_KEY_SECRET;
if (razorpayKey && razorpaySecret) {
  razorpay = new Razorpay({ key_id: razorpayKey, key_secret: razorpaySecret });
} else {
  // Log a clear warning; controller/service methods will handle absence
  // eslint-disable-next-line no-console
  console.warn('Razorpay not configured: missing RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET');
}

export const paymentService = {
  async createStripeSession(userId: string, payload: any) {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: payload.currency || 'usd',
            product_data: { name: payload.planName || 'AI Studio Pro Credits' },
            unit_amount: payload.amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/payments/success`,
      cancel_url: `${process.env.FRONTEND_URL}/payments/cancel`,
      metadata: { userId, plan: payload.planName },
    });

    return { url: session.url };
  },

  async createRazorpayOrder(userId: string, payload: any) {
    if (!razorpay) throw new Error('Razorpay not configured: RAZORPAY_KEY_ID/RAZORPAY_KEY_SECRET required');

    const order = await razorpay.orders.create({
      amount: payload.amount,
      currency: payload.currency || 'INR',
      receipt: `receipt_${userId}_${Date.now()}`,
      payment_capture: 1,
    });

    await paymentRepository.create({
      userId,
      provider: 'RAZORPAY',
      providerPaymentId: order.id,
      plan: payload.planName || 'AI Subscription',
      amount: payload.amount,
      currency: payload.currency || 'INR',
      status: 'PENDING',
    });

    return order;
  },

  async handleStripeWebhook(req: any) {
    const payload = req.body;
    const sig = req.headers['stripe-signature'];
    if (!sig) throw new Error('Missing Stripe signature');

    const event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.metadata?.userId) {
        await paymentRepository.create({
          userId: session.metadata.userId,
          provider: 'STRIPE',
          providerPaymentId: session.id,
          plan: session.metadata.plan,
          amount: Number(session.amount_total || 0),
          currency: session.currency || 'usd',
          status: 'COMPLETED',
          metadata: session,
        });
      }
    }
    return event;
  },

  async handleRazorpayWebhook(req: any) {
    const payload = req.body;
    if (payload.event === 'payment.captured') {
      const payment = payload.payload.payment.entity;
      await paymentRepository.create({
        userId: payment.notes?.userId || 'unknown',
        provider: 'RAZORPAY',
        providerPaymentId: payment.id,
        plan: payment.notes?.plan || 'AI Payment',
        amount: Number(payment.amount),
        currency: payment.currency,
        status: 'COMPLETED',
        metadata: payload,
      });
    }
    return payload;
  },
};
