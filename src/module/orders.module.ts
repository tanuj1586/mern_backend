import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersController } from 'src/orders/orders.controller';
import { PaymentsService } from 'src/orders/payment.service';
import { Payment, PaymentSchema } from 'src/schema/payment.schema';
import { MailService } from 'src/service/mail.service';
import { JwtStrategy } from 'src/strategy/jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Payment.name, schema: PaymentSchema }]),
  ],
  providers: [PaymentsService, JwtStrategy,MailService ],
  controllers: [OrdersController],
})
export class OrdersModule {}
