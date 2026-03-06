import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { BullModule } from '@nestjs/bullmq';
import { EmailProcessor } from './email.processor';
import { EmailController } from './email.controller';

@Module({
  imports: [BullModule.registerQueue({name: 'email'})],
  providers: [EmailService, EmailProcessor],
  exports: [EmailService],
  controllers: [EmailController]
})
export class EmailModule {}