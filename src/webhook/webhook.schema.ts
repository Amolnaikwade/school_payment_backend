import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebhookLogDocument = WebhookLog & Document;

@Schema({ timestamps: true })
export class WebhookLog {
  @Prop({ required: true })
  raw_payload: Record<string, any>;

  @Prop({ default: false })
  processed: boolean;

  @Prop()
  notes?: string;
}

export const WebhookLogSchema = SchemaFactory.createForClass(WebhookLog);
