import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";

@Processor('email')
export class EmailProcessor extends WorkerHost {
    async sendWelcomeEmail(job: any) {
        const { to, name } = job.data;
        console.log(`Sending welcome email to ${to} for ${name}`);
        // Simulate email sending logic here
    }
    async process(job: Job) {
        if (job.name === 'welcome-email') {
            console.log('Sending welcome email to user:', job.data.userId);

            await new Promise((resolve) => setTimeout(resolve, 3000));

            console.log('Email sent!');
        }
    }
}