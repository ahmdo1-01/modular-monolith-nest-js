import { Controller, Get, Inject, Param, ParseIntPipe, Post } from "@nestjs/common";
import { PaymentsService } from "./payment.service";

@Controller("payments")
export class PaymentsController {
    constructor(
        private readonly payment_service: PaymentsService
    ) {}
    @Post("user/:id")
    processPaymentForUser(@Param("id", ParseIntPipe) userId: string) {
        this.payment_service.processPaymentForUser(userId)
        return {
            message: "Payment processed"
        }
    }

    @Get("userid/:id") 
    retrievePaymentInfoForUser(@Param("id", ParseIntPipe) userId: string) {
        return this.payment_service.retrieveUserPaymentInfoInProcessing(userId)
    }
}