import { Module } from '@nestjs/common';
import { TaskQueueService } from './task-queue.service';
import { PrismaModule } from '../prisma/prisma.module';
import { NotificationWorkerService } from './task-worker';
import { PushNotificationModule } from 'src/push-notification/push-notification.module';

@Module({
    imports: [PrismaModule, PushNotificationModule],
    providers: [TaskQueueService, NotificationWorkerService],
    exports: [TaskQueueService, NotificationWorkerService],
})
export class TaskQueueModule {}