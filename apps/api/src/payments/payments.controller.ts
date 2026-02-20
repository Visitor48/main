import { Body, Controller, Headers, Post, RawBodyRequest, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private payments: PaymentsService) {}
  @Post('checkout') @UseGuards(JwtAuthGuard) create(@Req() req: any, @Body('planCode') planCode: string) { return this.payments.createCheckout(req.user.sub, planCode); }
  @Post('webhook') webhook(@Headers('stripe-signature') sig: string, @Req() req: RawBodyRequest<Request>) { return this.payments.handleWebhook(sig, req.rawBody as Buffer); }
}
