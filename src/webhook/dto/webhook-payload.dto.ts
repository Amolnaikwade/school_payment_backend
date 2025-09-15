import { IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';

export class WebhookPayloadDto {
  @IsNotEmpty()
  @IsNumber()
  status: number;

  @IsNotEmpty()
  @IsObject()
  order_info: {
    @IsString()
    order_id: string;

    @IsNumber()
    order_amount: number;

    @IsNumber()
    transaction_amount: number;

    @IsString()
    gateway: string;

    @IsString()
    bank_reference: string;

    @IsString()
    status: string;

    @IsString()
    payment_mode: string;

    @IsString()
    payemnt_details: string;

    @IsString()
    Payment_message: string;

    @IsString()
    payment_time: string;

    @IsOptional()
    @IsString()
    error_message?: string;
  };
}
