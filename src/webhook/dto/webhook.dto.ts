import { IsNotEmpty, IsObject } from 'class-validator';

export class WebhookDto {
  @IsNotEmpty()
  status: number;

  @IsNotEmpty()
  order_info: Record<string, any>;
}
