import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { TaskQueueService } from './task-queue.service';
import { PushNotificationService } from 'src/push-notification/push-notification.service';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class NotificationWorkerService implements OnModuleInit, OnModuleDestroy {
  private workerRunning = false;
  
  constructor(private taskQueue: TaskQueueService, private readonly pushNotification: PushNotificationService) {}

  onModuleInit() {
    this.workerRunning = true;
    this.startWorker().catch(err => {
      console.error('Worker crashed:', err);
    });
    console.log('Notification Worker started');
  }

  onModuleDestroy() {
    this.workerRunning = false;
  }

  async startWorker() {
    while (this.workerRunning) {
      const task = await this.taskQueue.fetchTask();
      console.log('Fetched task:', task);

      if (!task) {
        await new Promise(r => setTimeout(r, 2000));
        continue;
      }

      try {
        console.log('Processing task >> ', task);

        // handle user_registered
        if (task.payload.type === 'user_registered') {
          console.log('Send notification to:', task.payload.user);

          await this.pushNotification
            .sendNotificationToMultipleTokens({
              role: "ADMIN",
              title: "New User Registered 🎉",
              body: `User ${task.payload.user.name} has registered.`,
              icon: "",
              type: "user_registered"
            })
            .catch((err) => console.error('Failed to send notification', err));
        }

        // handle confirmed_registered_user
        if (task.payload.type === 'confirmed_registered_user') {
          console.log('Send confirmation notification to:', task.payload.user);

          await this.pushNotification
            .sendNotificationToMultipleTokens({
              role: task.payload.user.role,
              title: "User Confirmed ✅",
              body: `Your account for ${task.payload.user.name} has been confirmed.`,
              icon: "",
              type: "user_confirmed"
            })
            .catch((err) => console.error('Failed to send notification', err));
        }

        if (task.payload.type === 'rejected_registered_user') {
          console.log('Send confirmation notification to:', task.payload.user);

          await this.pushNotification
            .sendNotificationToMultipleTokens({
              role: task.payload.user.role,
              title: "User Rejected ",
              body: `Your account for ${task.payload.user.name} has been rejected.`,
              icon: "",
              type: "user_rejected"
            })
            .catch((err) => console.error('Failed to send notification', err));
        }

        // mark task completed
        await this.taskQueue.completeTask(task.id);
      } catch (err) {
        console.error('Task processing failed:', err);
        // optionally: await this.taskQueue.failTask(task.id, err.message);
      }
    }
  }


  @Cron(CronExpression.EVERY_10_SECONDS)
  async handleStuckTasks() {
    const stuckTasks = await this.taskQueue.findStuckTasks(1); // older than 5 min
    for (const task of stuckTasks) {
      console.warn(`Task ${task.id} is stuck. Marking as failed.`);
      await this.taskQueue.failTask(task.id, 'Task stuck too long');
    }
  }

}