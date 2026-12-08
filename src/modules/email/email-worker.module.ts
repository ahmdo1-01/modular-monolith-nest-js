import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailDeliveryProcessor } from './internal/email-delivery.processor';
import { EMAIL_QUEUE_NAME } from './internal/email.service';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: '127.0.0.1',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: EMAIL_QUEUE_NAME,
    }),
  ],
  providers: [EmailDeliveryProcessor],
})
export class EmailWorkerModule {}