import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { NotificationService } from "./notification.service";
import { Injectable, Logger } from "@nestjs/common";

@Injectable()
@Processor('notification')
export class NotificationProcessor extends WorkerHost {
    private readonly logger: Logger;
    constructor(
        private readonly streamService: NotificationService
    ) {
        super();
        // this.logger = new Logger(NotificationProcessor.name);
    }
    async process(job: Job<any>) {
        if (job.name == 'daily-reminder') {
            // Simulate notification processing logic here
            const message = {
                type: job.data.type,
                content: `Notification ${job.data.type}`,
                time: new Date().toISOString()
            }

            // this.notificationController.sendNotification(message);

            this.logger.log('Processing notification job:', message);
            // push SSE
            this.streamService.sendNotification(message);
        }
    }
}