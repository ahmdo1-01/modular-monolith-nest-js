import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { EmailPayload, IEmailApi, SEND_EMAIL_JOB_TAG } from '../public/email-api.interface';

export const EMAIL_QUEUE_NAME = 'email-delivery'

@Injectable()
export class EmailService implements IEmailApi {
  constructor(
    @InjectQueue(EMAIL_QUEUE_NAME) private readonly emailQueue: Queue,
  ) {}
 
  async sendEmail(payload: EmailPayload): Promise<{jobId: string, status: 'QUEUED'}> {
    const job = await this.emailQueue.add(
      SEND_EMAIL_JOB_TAG, 
      payload,
      {
        attempts: 3, 
        backoff: {type: 'exponential', delay: 2000}, 
        removeOnComplete: true
      }
    );

    return {
      jobId: job.id ?? 'unknown',
      status: 'QUEUED'
    }
  }
}