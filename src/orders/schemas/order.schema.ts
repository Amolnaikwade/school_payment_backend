import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, auto: true })
  _id: Types.ObjectId;

  @Prop({ type: String, required: true, index: true })
  school_id: string;

  @Prop({ type: String, required: true })
  trustee_id: string;

  @Prop({ type: Object, required: true })
  student_info: { name: string; id: string; email: string };

  @Prop({ type: String })
  gateway_name: string;

  @Prop({ type: String, unique: true, sparse: true, index: true })
  custom_order_id?: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
