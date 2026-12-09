import { BadRequestException, Controller, Inject, Injectable, Param, ParseIntPipe, Post } from "@nestjs/common";
import { IPaymentApi, PAYMENT_QUEUE_NAME, PaymentInfo, PROCESS_PAYMENT_TAG } from "../public/payment.interface";
import { Queue } from 'bullmq';

@Controller("payments")
@Injectable()
export class PaymentsService implements IPaymentApi {
    constructor(
        @Inject(PAYMENT_QUEUE_NAME) private readonly payment_queue: Queue
    ) {}

    payments_processing: PaymentInfo[] = []

    processPaymentForUser(userId: string): PaymentInfo {
        const payment_info: PaymentInfo = {
            'userId': userId,
        }
        this.payment_queue.add(PROCESS_PAYMENT_TAG, payment_info)
        this.payments_processing.push(payment_info)
        return payment_info
    }

    retrieveUserPaymentInfoInProcessing(userId: string): PaymentInfo {
        const user_id_payment_info = this.payments_processing.find((payment_info) => payment_info.userId == userId)
        if (!user_id_payment_info) {
            throw new BadRequestException(`Payment (processing) for userid ${userId} does not exist`)
        }

        return user_id_payment_info
    }

    onUserPaymentProcessed(user_payment_info: PaymentInfo) {
        this.payments_processing = this.payments_processing.filter((payment_info) => payment_info.userId != user_payment_info.userId)
    }
}