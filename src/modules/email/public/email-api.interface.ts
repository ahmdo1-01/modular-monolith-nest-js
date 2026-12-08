export interface EmailPayload {
    to: string,
    subject: string,
    body: string
}

export const EMAIL_API = Symbol("EMAIL_API")
export const SEND_EMAIL_JOB_TAG = "send-email"

export interface IEmailApi {
    sendEmail(payload: EmailPayload): Promise<{jobId: string, status: 'QUEUED'}>
} 