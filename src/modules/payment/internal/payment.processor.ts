import { OnWorkerEvent, Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { IPaymentApi, PAYMENT_API, PAYMENT_QUEUE_NAME, PaymentInfo, PROCESS_PAYMENT_TAG } from "../public/payment.interface";
import { Inject } from "@nestjs/common";

@Processor(PAYMENT_QUEUE_NAME)
export class PaymentProcessor extends WorkerHost {
    constructor(@Inject(PAYMENT_API) private readonly payment_api: IPaymentApi) {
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
    this.payment_api.onUserPaymentProcessed(job.data)
  }
}