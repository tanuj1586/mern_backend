import { Controller, Post, Body, Get } from '@nestjs/common';
import Stripe from 'stripe';
import { PaymentsService } from './payment.service';
import { ConfigService } from '@nestjs/config';


@Controller('orders')
export class OrdersController {
  private stripe: Stripe;

  constructor(private paymentsService: PaymentsService,private configService: ConfigService,){
      const secret = this.configService.get<string>('STRIPE_SECRET')!;
    this.stripe = new Stripe(secret, { apiVersion: '2022-11-15' as any});
  }

  @Post('create-checkout-session')
  async createCheckoutSession(@Body() body: { productName: string; price: number; customerName: string; customerEmail: string; customerAddress: { line1: string; city: string; postal_code: string; country: string } }) {
    const { productName, price, customerName, customerEmail, customerAddress } = body;

    //  Stripe customer
    const customer = await this.stripe.customers.create({
      name: customerName,
      email: customerEmail,
      address: customerAddress,
    });

    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer: customer.id,
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: { name: productName },
            unit_amount: price * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: 'http://localhost:3000/dashboard?success=true',
      cancel_url: 'http://localhost:3000/dashboard?canceled=true',
    });

     await this.paymentsService.create({
      productName,
      amount: price,
      currency: 'INR',
      customerName,
      customerEmail,
      status: 'pending',
      stripeSessionId: session.id,
    });


    return { url: session.url };
  }

  @Get("payment-history")
  async fetchPaymentHistory(){
     return await this.paymentsService.findAll();
  }
}
