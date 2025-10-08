import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TaskQueueService {
  constructor(private prisma: PrismaService) {}

  // Fire-and-forget enqueue
  async enqueueTask(payload: any) {
    await this.prisma.task.create({
      data: { payload },
    });
  }

  // Fetch one task using SKIP LOCKED
  // async fetchTask() {
  //   const task = await this.prisma.$queryRaw<
  //     any
  //   >`WITH cte AS (
  //         SELECT id FROM "Task"
  //         WHERE status = 'pending'
  //         ORDER BY "createdAt"
  //         LIMIT 1
  //         FOR UPDATE SKIP LOCKED
  //       )
  //       UPDATE "Task"
  //       SET status = 'in_progress', "startedAt" = NOW()
  //       FROM cte
  //       WHERE "Task".id = cte.id
  //       RETURNING *;`;

  //   return task[0]; // undefined if no task
  // }

  async fetchTask() {
  const task = await this.prisma.$queryRaw<any>`
    WITH cte AS (
      SELECT id FROM "Task"
      WHERE status = 'pending' 
        AND "retryCount" < "maxRetries"
      ORDER BY "createdAt"
      LIMIT 1
      FOR UPDATE SKIP LOCKED
    )
    UPDATE "Task"
    SET 
      status = 'in_progress', 
      "startedAt" = NOW(),
      "retryCount" = "retryCount" + 1
    FROM cte
    WHERE "Task".id = cte.id
    RETURNING *;`;

  return task[0];
}

async failTask(id: number, error: string) {
  const task = await this.prisma.task.findUnique({ where: { id } });
  
  if (task && task.retryCount >= task.maxRetries) {
    await this.prisma.task.update({
      where: { id },
      data: { status: 'failed', error },
    });
  } else {
    await this.prisma.task.update({
      where: { id },
      data: { status: 'pending', error }, // Retry
    });
  }
  }
  
  async completeTask(id: number) {
    await this.prisma.task.update({
      where: { id },
      data: { status: 'completed' },
    });
  }

  async findStuckTasks(minutes = 5) {
    return this.prisma.task.findMany({
      where: {
        status: 'in_progress',
        startedAt: { lt: new Date(Date.now() - minutes * 60_000) },
      },
    });
  }
}
