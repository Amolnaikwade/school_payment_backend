import { IsNotEmpty, IsString, IsNumber, IsDate, IsOptional } from 'class-validator';

export class CreateOrderStatusDto {
  @IsNotEmpty()
  @IsString()
  collect_id: string; // reference to Order

  @IsNotEmpty()
  @IsNumber()
  order_amount: number;

  @IsNotEmpty()
  @IsNumber()
  transaction_amount: number;

  @IsNotEmpty()
  @IsString()
  payment_mode: string;

  @IsOptional()
  @IsString()
  payment_details?: string;

  @IsOptional()
  @IsString()
  bank_reference?: string;

  @IsOptional()
  @IsString()
  payment_message?: string;

  @IsNotEmpty()
  @IsString()
  status: string; // success, failed, pending

  @IsOptional()
  @IsString()
  error_message?: string;

  @IsNotEmpty()
  @IsDate()
  payment_time: Date;
}
