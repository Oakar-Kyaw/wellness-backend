import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './shared/prisma/prisma.module';
import { AttendancesModule } from './attendances/attendances.module';
import { GympackagesModule } from './gympackages/gympackages.module';
import { MembershipassigmentsModule } from './membershipassigments/membershipassigments.module';
import envConfig from 'config/envConfig';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [envConfig]
  }),
    UsersModule,
    PrismaModule,
    AttendancesModule,
    GympackagesModule,
    MembershipassigmentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
