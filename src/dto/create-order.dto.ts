// src/dto/create-order.dto.ts
import { IsString, IsNotEmpty, IsObject } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  schoolId: string;

  @IsString()
  @IsNotEmpty()
  trusteeId: string;

  @IsObject()
  studentInfo: {
    name: string;
    id: string;
    email: string;
  };

  @IsString()
  gatewayName: string;
}
