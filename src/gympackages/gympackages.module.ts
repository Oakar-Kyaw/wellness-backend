import { Module } from '@nestjs/common';
import { GympackagesService } from './gympackages.service';
import { GympackagesController } from './gympackages.controller';

@Module({
  controllers: [GympackagesController],
  providers: [GympackagesService],
})
export class GympackagesModule {}
