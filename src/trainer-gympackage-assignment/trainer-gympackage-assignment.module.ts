import { Module } from '@nestjs/common';
import { TrainerGympackageAssignmentService } from './trainer-gympackage-assignment.service';
import { TrainerGympackageAssignmentController } from './trainer-gympackage-assignment.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TrainerGympackageAssignmentController],
  providers: [TrainerGympackageAssignmentService],
})
export class TrainerGympackageAssignmentModule {}
