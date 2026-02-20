import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { PrismaService } from '../common/prisma.service';
import { DiscordService } from '../discord/discord.service';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;
  constructor(private config: ConfigService, private prisma: PrismaService, private discord: DiscordService) {
    this.stripe = new Stripe(config.get<string>('STRIPE_SECRET_KEY') || '', { apiVersion: '2024-06-20' });
  }
  async createCheckout(userId: string, planCode: string) {
    const plan = await this.prisma.plan.findUnique({ where: { code: planCode } });
    if (!plan) throw new Error('Plan not found');
    return this.stripe.checkout.sessions.create({ mode: 'payment', line_items: [{ price_data: { currency: plan.currency.toLowerCase(), product_data: { name: plan.title }, unit_amount: plan.priceCents }, quantity: 1 }], success_url: this.config.get('STRIPE_SUCCESS_URL')!, cancel_url: this.config.get('STRIPE_CANCEL_URL')!, metadata: { userId, planId: plan.id } });
  }
  async handleWebhook(sig: string, payload: Buffer) {
    const event = this.stripe.webhooks.constructEvent(payload, sig, this.config.get('STRIPE_WEBHOOK_SECRET')!);
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object as Stripe.Checkout.Session;
      const userId = s.metadata?.userId!;
      const planId = s.metadata?.planId!;
      await this.prisma.payment.upsert({ where: { externalId: s.id }, update: { status: 'SUCCEEDED' }, create: { externalId: s.id, provider: 'stripe', amountCents: s.amount_total || 0, currency: (s.currency || 'rub').toUpperCase(), userId, planId, status: 'SUCCEEDED' } });
      const endsAt = new Date(); endsAt.setMonth(endsAt.getMonth() + 1);
      await this.prisma.subscription.create({ data: { userId, planId, endsAt } });
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      if (user?.discordId) await this.discord.grantRole(user.discordId, this.config.get('DISCORD_SUBSCRIBER_ROLE_ID')!);
    }
    return { received: true };
  }
}
