import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EMAIL_QUEUE_NAME, EmailService } from './internal/email.service';
import { EMAIL_API } from './public/email-api.interface';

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
