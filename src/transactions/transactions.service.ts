import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order } from '../orders/schemas/order.schema';
import { OrderStatus } from '../order-status/order-status.schema';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<Order>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatus>,
  ) {}

  async list(page = 1, limit = 10, sort = 'payment_time', order = 'desc') {
    const skip = (page - 1) * limit;
    const sortDir = order === 'asc' ? 1 : -1;
    const pipeline: any[] = [
      { $lookup: {
          from: this.orderStatusModel.collection.name,
          localField: '_id',
          foreignField: 'collect_id',
          as: 'order_status'
      }},
      { $unwind: { path: '$order_status', preserveNullAndEmptyArrays: true } },
      { $project: {
          collect_id: '$_id',
          school_id: '$school_id',
          gateway: '$gateway_name',
          order_amount: '$order_status.order_amount',
          transaction_amount: '$order_status.transaction_amount',
          status: '$order_status.status',
          custom_order_id: '$custom_order_id',
          payment_time: '$order_status.payment_time'
      }},
      { $sort: { [sort]: sortDir } },
      { $skip: skip },
      { $limit: limit }
    ];

    const data = await this.orderModel.aggregate(pipeline).exec();
    const total = await this.orderModel.countDocuments();
    return { data, page, limit, total };
  }

  async listBySchool(schoolId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const pipeline: any[] = [
      { $match: { school_id: schoolId } },
      { $lookup: {
          from: this.orderStatusModel.collection.name,
          localField: '_id',
          foreignField: 'collect_id',
          as: 'order_status'
      }},
      { $unwind: { path: '$order_status', preserveNullAndEmptyArrays: true } },
      { $project: {
          collect_id: '$_id',
          school_id: '$school_id',
          gateway: '$gateway_name',
          order_amount: '$order_status.order_amount',
          transaction_amount: '$order_status.transaction_amount',
          status: '$order_status.status',
          custom_order_id: '$custom_order_id'
      }},
      { $skip: skip },
      { $limit: limit }
    ];
    const data = await this.orderModel.aggregate(pipeline).exec();
    const total = await this.orderModel.countDocuments({ school_id: schoolId });
    return { data, page, limit, total };
  }

  async getStatusByCustomOrderId(customOrderId: string) {
    const order = await this.orderModel.findOne({ custom_order_id: customOrderId }).lean();
    if (!order) return { found: false };
    const status = await this.orderStatusModel.findOne({ collect_id: order._id }).lean();
    return {
      collect_id: order._id,
      custom_order_id,
      status: status?.status ?? 'unknown',
      order_amount: status?.order_amount,
      transaction_amount: status?.transaction_amount,
      payment_time: status?.payment_time
    };
  }
}
