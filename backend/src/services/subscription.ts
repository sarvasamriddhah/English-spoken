import Stripe from 'stripe';
import { db } from '@config/database';
import { AppError } from '@middleware/errorHandler';
import { v4 as uuid } from 'uuid';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

export class SubscriptionService {
  async createSubscription(
    userId: string,
    tier: 'premium' | 'pro',
    paymentToken: string
  ): Promise<any> {
    try {
      // Get user
      const user = await db.queryOne('SELECT email, name FROM users WHERE id = $1', [userId]);

      if (!user) {
        throw new AppError('User not found', 404, 'NOT_FOUND');
      }

      // Create Stripe customer
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId },
      });

      // Create subscription
      const priceId = this.getPriceId(tier);
      const subscription = await stripe.subscriptions.create({
        customer: customer.id,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
      });

      // Update user subscription in database
      const expiresAt = new Date();
      expiresAt.setMonth(expiresAt.getMonth() + 1);

      await db.query(
        `UPDATE users SET subscription_tier = $1, subscription_expires_at = $2 WHERE id = $3`,
        [tier, expiresAt, userId]
      );

      return {
        subscriptionId: subscription.id,
        customerId: customer.id,
        tier,
        status: subscription.status,
        expiresAt,
      };
    } catch (error) {
      console.error('Subscription creation error:', error);
      throw error;
    }
  }

  async cancelSubscription(userId: string): Promise<void> {
    try {
      // Get user's subscription
      const user = await db.queryOne(
        'SELECT id FROM users WHERE id = $1 AND subscription_tier != $2',
        [userId, 'free']
      );

      if (!user) {
        throw new AppError('No active subscription', 400, 'NO_SUBSCRIPTION');
      }

      // Cancel subscription in Stripe
      // In production, you'd retrieve the Stripe subscription ID first

      // Update user subscription
      await db.query(
        `UPDATE users SET subscription_tier = $1, subscription_expires_at = NULL WHERE id = $2`,
        ['free', userId]
      );
    } catch (error) {
      console.error('Subscription cancellation error:', error);
      throw error;
    }
  }

  private getPriceId(tier: string): string {
    const priceIds: Record<string, string> = {
      premium: process.env.STRIPE_PREMIUM_PRICE_ID || 'price_premium',
      pro: process.env.STRIPE_PRO_PRICE_ID || 'price_pro',
    };

    return priceIds[tier] || '';
  }
}

export const subscriptionService = new SubscriptionService();
