import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { PrismaModule } from '../shared/prisma/prisma.module';
import { TaskQueueModule } from 'src/shared/task-queue/task-queue.module';

@Module({
  imports: [PrismaModule, TaskQueueModule],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
