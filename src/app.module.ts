import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './shared/prisma/prisma.module';
import { AttendancesModule } from './attendances/attendances.module';
import { GympackagesModule } from './gym-packages/gym-packages.module';
import { MembershipassigmentsModule } from './membership-assigments/membership-assigments.module';
import { AuthModule } from './auth/auth.module';
import envConfig from '../config/envConfig';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth/authguard';
import { BrandModule } from './brand/brand.module';
import { BranchModule } from './branch/branch.module';
import { QrSystemModule } from './qr-system/qr-system.module';
import { PushNotificationModule } from './push-notification/push-notification.module';

@Module({
  imports: [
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
    PushNotificationModule,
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
