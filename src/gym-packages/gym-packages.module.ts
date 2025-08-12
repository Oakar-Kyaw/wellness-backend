import { Module } from '@nestjs/common';
import { GympackagesService } from './gym-packages.service';
import { GympackagesController } from './gym-packages.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [GympackagesController],
  providers: [GympackagesService],
})
export class GympackagesModule {}
