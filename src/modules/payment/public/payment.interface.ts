export const PROCESS_PAYMENT_TAG = "ProcessPayment"
export const PAYMENT_QUEUE_NAME = "PAYMENT_QUEUE_NAME"
export const PAYMENT_API = Symbol("PAYMENT_API")

export interface PaymentInfo {
    userId: string
}

export interface IPaymentApi {
    processPaymentForUser(userId: string): PaymentInfo
    retrieveUserPaymentInfoInProcessing(userId: string): PaymentInfo
    onUserPaymentProcessed(paymentInfo: PaymentInfo): void
} 