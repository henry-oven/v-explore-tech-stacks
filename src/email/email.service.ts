import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
@Injectable()
export class EmailService {
    constructor(
        @InjectQueue('email') private readonly emailQueue: Queue
    ) { }

    async sendWelcomeEmail(userId: number) {
        await this.emailQueue.add('welcome-email', {
            userId,
        });
        
        return { message: 'Email job added to queue' };

    }
}
