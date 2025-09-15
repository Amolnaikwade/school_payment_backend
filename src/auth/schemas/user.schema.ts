import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ type: String, required: true, unique: true })
  username: string;

  @Prop({ type: String, required: true })
  password: string; // Store hashed password

  @Prop({ type: String, enum: ['admin', 'trustee', 'student'], default: 'student' })
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
