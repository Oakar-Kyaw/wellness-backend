import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../shared/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import envConfig from '../../config/envConfig';
import { AuthGuard } from './authguard';
import { TaskQueueModule } from 'src/shared/task-queue/task-queue.module';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      global: true,
      secret: envConfig().JWTSecret,
      //for testing
      //signOptions: { expiresIn: '600s' },
      // //for production
      signOptions: {
        expiresIn:
          envConfig().environment === 'development' ? '3600s' : '86400s',
      },
    }),
    TaskQueueModule
  ],
  providers: [AuthService, AuthGuard],
  controllers: [AuthController],
})
export class AuthModule {}
