import { Module } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { BullModule } from '@nestjs/bullmq';
import { NotificationProcessor } from './notification.processor';

@Module({
  imports: [BullModule.registerQueue({name: 'notification'})],
  controllers: [NotificationController,],
  providers: [NotificationService, NotificationProcessor],
  exports: [NotificationService]
})
export class NotificationModule {}
