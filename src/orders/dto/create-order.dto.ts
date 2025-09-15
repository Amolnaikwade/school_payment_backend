import { IsNotEmpty, IsString, IsEmail, IsObject } from 'class-validator';

export class CreateOrderDto {
  @IsNotEmpty()
  @IsString()
  school_id: string;

  @IsNotEmpty()
  @IsString()
  trustee_id: string;

  @IsObject()
  student_info: {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    id: string;

    @IsEmail()
    email: string;
  };

  @IsNotEmpty()
  @IsString()
  gateway_name: string;
}
