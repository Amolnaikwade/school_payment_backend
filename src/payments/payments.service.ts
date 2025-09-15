import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreatePaymentDto } from './dto/create-payment.dto';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class PaymentService {
  private readonly apiKey = process.env.PAYMENT_API_KEY; // from .env
  private readonly pgKey = process.env.PG_KEY;           // from .env
  private readonly baseUrl = 'https://uat.setu.co/api/v2/collect'; 

  async createPayment(dto: CreatePaymentDto) {
    try {
      // Step 1: Build payload
      const payload = {
        orderId: dto.orderId,
        orderAmount: dto.orderAmount,
        schoolId: dto.schoolId,
        studentId: dto.studentId,
        pg_key: this.pgKey,
      };

      // Step 2: Sign payload with JWT
      const signedPayload = jwt.sign(payload, this.apiKey, { algorithm: 'HS256' });

      // Step 3: Send request to Payment API
      const response = await axios.post(
        `${this.baseUrl}/create-collect-request`,
        { payload: signedPayload },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.apiKey}`,
          },
        },
      );

      // Step 4: Return redirect link
      if (response.data?.redirect_url) {
        return { payment_url: response.data.redirect_url };
      }

      throw new HttpException('Failed to create payment', HttpStatus.BAD_REQUEST);
    } catch (error) {
      console.error(error);
      throw new HttpException(
        error.response?.data || 'Payment API error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
