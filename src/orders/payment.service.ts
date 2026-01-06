import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Payment, PaymentDocument } from 'src/schema/payment.schema';


@Injectable()
export class PaymentsService {
  constructor(@InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>) {}

  async create(paymentData: Partial<Payment>): Promise<Payment> {
    const payment = new this.paymentModel(paymentData);
    return payment.save();
  }

  async updateStatus(stripeSessionId: string, status: string) {
    return this.paymentModel.findOneAndUpdate({ stripeSessionId }, { status }, { new: true });
  }

  async findAll() {
    return this.paymentModel.find();
  }
}
