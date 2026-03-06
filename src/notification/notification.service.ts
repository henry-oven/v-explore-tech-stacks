import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Observable, Subject } from 'rxjs';

@Injectable()
export class NotificationService {
    constructor(){}
    private notificationStream = new Subject<any>();

    get stream$(): Observable<any> {
        return this.notificationStream.asObservable();
    }

    sendNotification(data: any) {
        this.notificationStream.next(data);
    }
}
