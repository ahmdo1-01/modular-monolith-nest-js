import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailDeliveryProcessor } from './modules/email/internal/email-delivery.processor';

@Module({
  imports: [
    BullModule.forRoot({
      connection: {
        host: '127.0.0.1',
        port: 6379,
      },
    }),
    BullModule.registerQueue({
      name: 'email-events',
    }),
  ],
  providers: [EmailDeliveryProcessor],
})
export class EmailWorkerModule {}