import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebhookLog, WebhookLogDocument } from './webhook.schema';
import { Order } from '../orders/schemas/order.schema';
import { OrderStatus } from '../order-status/order-status.schema';

@Injectable()
export class WebhookService {
  private logger = new Logger('WebhookService');

  constructor(
    @InjectModel(WebhookLog.name) private webhookLogModel: Model<WebhookLogDocument>,
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatus>,
  ) {}

  async process(payload: any) {
    // 1. Log raw payload
    const log = await this.webhookLogModel.create({ raw_payload: payload, processed: false });

    try {
      const orderInfo = payload.order_info;
      if (!orderInfo || !orderInfo.order_id) {
        await this.webhookLogModel.findByIdAndUpdate(log._id, { notes: 'missing order_info or order_id' });
        throw new Error('Invalid webhook payload: missing order_info.order_id');
      }

      // order_id format: collect_id/transaction_id
      const [collectId, transactionId] = String(orderInfo.order_id).split('/');

      // Find order - collect_id should be ObjectId string
      const order = await this.orderModel.findById(collectId);
      if (!order) {
        await this.webhookLogModel.findByIdAndUpdate(log._id, { notes: `order ${collectId} not found` });
        throw new Error('Order not found: ' + collectId);
      }

      // Upsert order status for this collect_id
      const update = {
        order_amount: orderInfo.order_amount,
        transaction_amount: orderInfo.transaction_amount,
        payment_mode: orderInfo.payment_mode,
        payment_details: orderInfo.payemnt_details || orderInfo.payment_details,
        bank_reference: orderInfo.bank_reference,
        payment_message: orderInfo.Payment_message || orderInfo.payment_message,
        status: orderInfo.status,
        error_message: orderInfo.error_message,
        payment_time: orderInfo.payment_time ? new Date(orderInfo.payment_time) : undefined,
        transaction_id: transactionId ? orderInfo.order_id : undefined,
      };

      await this.orderStatusModel.findOneAndUpdate(
        { collect_id: order._id },
        { $set: update },
        { upsert: true, new: true },
      );

      await this.webhookLogModel.findByIdAndUpdate(log._id, { processed: true, notes: 'updated order status' });
      this.logger.log(`Processed webhook for order ${order._id}`);
    } catch (err) {
      await this.webhookLogModel.findByIdAndUpdate(log._id, { processed: false, notes: err.message });
      this.logger.error(`Webhook processing failed: ${err.message}`);
      throw err;
    }
  }
}
