import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class SchedulerService implements OnModuleInit {
  constructor(
    @InjectQueue('notification')
    private readonly notificationQueue: Queue,
  ) {}

  async onModuleInit() {
    // 🌅 Morning - 8AM
    await this.notificationQueue.add(
      'daily-reminder',
      { type: 'morning' },
      {
        jobId: 'daily-morning',
        repeat: {
              pattern: '0 8 * * *',
            //   pattern: '15 10 * * *',
        },
      },
    );

    // ☀ Afternoon - 1PM
    await this.notificationQueue.add(
      'daily-reminder',
      { type: 'afternoon' },
      {
        jobId: 'daily-afternoon',
        repeat: {
          pattern: '0 13 * * *',
        },
      },
    );

    // 🌙 Evening - 8PM
    await this.notificationQueue.add(
      'daily-reminder',
      { type: 'evening' },
      {
        jobId: 'daily-evening',
        repeat: {
          pattern: '0 20 * * *',
        },
      },
    );

    console.log('Daily notification jobs scheduled');
  }
}