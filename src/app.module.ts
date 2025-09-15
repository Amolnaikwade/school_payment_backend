import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { OrdersModule } from './orders/orders.module';
import { OrderStatusModule } from './order-status/order-status.module';
import { WebhookModule } from './webhook/webhook.module';
import { TransactionsModule } from './transactions/transactions.module';
import { PaymentModule } from './payments/payments.module'
@Module({
  imports: [AuthModule, UsersModule, OrdersModule, OrderStatusModule, WebhookModule,PaymentModule, TransactionsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
