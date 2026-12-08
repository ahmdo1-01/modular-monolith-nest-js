import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailModule } from './modules/email/email.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
     BullModule.forRoot({
      connection: {
        host: '127.0.0.1',
        port: 6379,
      }
    }),
    EmailModule,
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
