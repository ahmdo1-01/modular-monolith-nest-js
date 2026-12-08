import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailDeliveryProcessor } from './internal/email-delivery.processor';
import { EmailService } from './internal/email.service';
import { EMAIL_API } from './public/email-api.interface';

@Module({
  imports: [
     BullModule.registerQueue({
        name: 'email-delivery',
        defaultJobOptions: {
            attempts: 3,
            backoff: {type: 'exponential', delay: 1000},
            removeOnComplete: true,
            removeOnFail: true // No need to have dead letter queues for now
        },
     }),
  ],
  controllers: [],
  providers: [
   EmailService,
   {
      provide: EMAIL_API,
      useExisting: EmailService
   }
  ],
  exports: [EMAIL_API]
})
export class EmailModule {}
