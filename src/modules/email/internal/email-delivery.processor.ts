import { Processor, WorkerHost } from "@nestjs/bullmq";
import { EMAIL_QUEUE_NAME } from "./email.service";
import { Job } from "bullmq";
import { EmailPayload, SEND_EMAIL_JOB_TAG } from "../public/email-api.interface";

import * as nodemailer from 'nodemailer';

@Processor(EMAIL_QUEUE_NAME)
export class EmailDeliveryProcessor extends WorkerHost {
    private readonly smtp_transporter = nodemailer.createTransport({
        host: 'https://gmail.com',
        port: 587,
        secure: false, 
        auth: {
            user: 'admin', 
            pass: 'super_secret_password', 
        },
    });

    async process(job: Job<EmailPayload>) {
        switch (job.name) {
            case SEND_EMAIL_JOB_TAG:
                const {to, subject, body} = job.data;

                console.log(`[EmailDeliveryProcessor]: Delivering to email ${to} / job_id: ${job.id}...`)

                await this.smtp_transporter.sendMail({
                    from: '"My App" <no-reply@myapp.com>',
                    to,
                    subject: subject,
                    text: body, 
                    html: `<h1>Welcome!</h1><p>${body}</p>`, // HTML body
                });

                console.log(`[EmailDeliveryProcessor]: Delivered to email ${to} / job_id: ${job.id}...`)
                break
        }
    }
}