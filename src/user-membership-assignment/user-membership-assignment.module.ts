import { Module } from '@nestjs/common';
import { UserMembershipAssignmentService } from './user-membership-assignment.service';
import { UserMembershipAssignmentController } from './user-membership-assignment.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UserMembershipAssignmentController],
  providers: [UserMembershipAssignmentService],
})
export class UserMembershipAssignmentModule {}
