import { Controller, Get, Param, Post } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('email')
export class EmailController {
    constructor(
        private readonly emailService: EmailService
    ) {}

    @Get('/:userId')
    send(@Param('userId') userId: string) {
      console.log('Received request to send email to user:', userId);
      // return true;
    return this.emailService.sendWelcomeEmail(Number(userId))
  }
}
