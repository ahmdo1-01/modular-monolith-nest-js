import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { PAYMENT_QUEUE_NAME } from './public/payment.interface';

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
  controllers: [],
  providers: [],
  exports: []
})
export class EmailModule {}
