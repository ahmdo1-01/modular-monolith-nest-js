import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { EmailWorkerModule } from './email-worker.module';

async function bootstrap() {
  const logger = new Logger('EmailWorker');
  const app = await NestFactory.createApplicationContext(EmailWorkerModule);
  app.enableShutdownHooks();
  logger.log('Email worker process started.');
}
bootstrap();