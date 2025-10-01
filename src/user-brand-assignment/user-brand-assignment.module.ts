import { Module } from '@nestjs/common';
import { UserBrandAssignmentService } from './user-brand-assignment.service';
import { UserBrandAssignmentController } from './user-brand-assignment.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UserBrandAssignmentController],
  providers: [UserBrandAssignmentService],
})
export class UserBrandAssignmentModule {}
