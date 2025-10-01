import { Module } from '@nestjs/common';
import { UserGympackageAssignmentService } from './user-gympackage-assignment.service';
import { UserGympackageAssignmentController } from './user-gympackage-assignment.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [UserGympackageAssignmentController],
  providers: [UserGympackageAssignmentService],
})
export class UserGympackageAssignmentModule {}
