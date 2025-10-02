import { Module } from '@nestjs/common';
import { UserBranchAssignmentService } from './user-branch-assignment.service';
import { UserBranchAssignmentController } from './user-branch-assignment.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UserBranchAssignmentController],
  providers: [UserBranchAssignmentService],
})
export class UserBranchAssignmentModule {}
