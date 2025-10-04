import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './shared/prisma/prisma.module';
import { AttendancesModule } from './attendances/attendances.module';
import { GympackagesModule } from './gym-packages/gym-packages.module';
import { MembershipassigmentsModule } from './membership/membership-assigments.module';
import { AuthModule } from './auth/auth.module';
import envConfig from '../config/envConfig';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/authguard';
import { BrandModule } from './brand/brand.module';
import { BranchModule } from './branch/branch.module';
import { QrSystemModule } from './qr-system/qr-system.module';
import { UserBrandAssignmentModule } from './user-brand-assignment/user-brand-assignment.module';
import { UserBranchAssignmentModule } from './user-branch-assignment/user-branch-assignment.module';
import { UserMembershipAssignmentModule } from './user-membership-assignment/user-membership-assignment.module';
import { UserGympackageAssignmentModule } from './user-gympackage-assignment/user-gympackage-assignment.module';
import { TrainerGympackageAssignmentModule } from './trainer-gympackage-assignment/trainer-gympackage-assignment.module';
import { PushNotificationModule } from './push-notification/push-notification.module';
import { TaskQueueModule } from './shared/task-queue/task-queue.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
     ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [envConfig],
    }),
    UsersModule,
    PrismaModule,
    AttendancesModule,
    GympackagesModule,
    MembershipassigmentsModule,
    AuthModule,
    BrandModule,
    BranchModule,
    QrSystemModule,
    UserBrandAssignmentModule,
    UserBranchAssignmentModule,
    UserMembershipAssignmentModule,
    UserGympackageAssignmentModule,
    TrainerGympackageAssignmentModule,
    PushNotificationModule,
    TaskQueueModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
