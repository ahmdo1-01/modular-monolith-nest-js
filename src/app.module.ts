import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailModule } from './modules/email/email.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    EmailModule,
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
