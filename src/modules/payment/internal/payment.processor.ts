import { OnWorkerEvent, Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { PAYMENT_QUEUE_NAME, PaymentInfo, PROCESS_PAYMENT_TAG } from "../public/payment.interface";
import { PaymentsService } from "./payment.service";

@Processor(PAYMENT_QUEUE_NAME)
export class PaymentProcessor extends WorkerHost {
    constructor(private readonly payment_service: PaymentsService) {
        super()
    }
    async process(job: Job) {
        switch (job.name) {
            case PROCESS_PAYMENT_TAG:
                const {userId} = job.data;
                console.log(`Processed payment for userid ${userId}`)
                break
        }
    }

  @OnWorkerEvent('completed')
  onCompleted(job: Job<PaymentInfo>) {
    this.payment_service.onUserPaymentProcessed(job.data)
  }
}