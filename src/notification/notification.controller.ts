import { Controller, Get, Injectable, Sse } from '@nestjs/common';
import { map, Observable, Subject } from 'rxjs';
import { NotificationService } from './notification.service';

@Injectable()
@Controller('notification')
export class NotificationController {
    constructor(
        private readonly notificationService: NotificationService
    ) { }
    private notificationStream = new Subject<any>();

    @Sse('stream')
    stream(): Observable<MessageEvent> {
        return this.notificationService.stream$.pipe(
            map((data) => ({
                data,
            } as MessageEvent)),
        );
    }

    @Get('/send')
    testSendNotification() {
        const message = {
            type: 'test',
            message: 'This is a test notification',
            time: new Date(),
        };

        this.notificationService.sendNotification(message);

        return { status: 'sent', message };
    }
}