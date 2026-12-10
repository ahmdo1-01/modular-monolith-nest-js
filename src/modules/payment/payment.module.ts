import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { PAYMENT_API, PAYMENT_QUEUE_NAME } from './public/payment.interface';
import { PaymentsController } from './internal/payment.controller';
import { PaymentsService } from './internal/payment.service';
import { PaymentProcessor } from './internal/payment.processor';

@Module({
  imports: [
     BullModule.forRoot({
       connection: {
         host: '127.0.0.1',
         port: 6379,
       },
     }),
     BullModule.registerQueue({
       name: PAYMENT_QUEUE_NAME,
     }),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService, PaymentProcessor, {
    provide: PAYMENT_API,
    useExisting: PaymentsService
  }],
  exports: [PAYMENT_API]
})
export class EmailModule {}
