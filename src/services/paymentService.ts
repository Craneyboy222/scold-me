import Stripe from 'stripe';
import { logger } from '../utils/logger';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

export class PaymentService {
  async createCheckoutSession(amount: number, currency: string, successUrl: string, cancelUrl: string) {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency,
            product_data: {
              name: 'Subscription',
            },
            unit_amount: amount,
          },
          quantity: 1,
        }],
        mode: 'payment',
        success_url: successUrl,
        cancel_url: cancelUrl,
      });
      return session.url;
    } catch (error) {
      logger.error(`Error creating checkout session: ${error.message}`);
      throw error;
    }
  }
}