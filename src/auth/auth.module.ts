import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PrismaModule } from '../shared/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import envConfig from '../../config/envConfig';

@Module({
  imports: [PrismaModule, JwtModule.register({
    global: true,
    secret: envConfig().JWTSecret, 
    //for production
    //signOptions: { expiresIn: '3600s' }
  })],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule {}
