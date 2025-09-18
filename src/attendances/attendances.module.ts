import { Module } from '@nestjs/common';
import { AttendancesService } from './attendances.service';
import { AttendancesController } from './attendances.controller';
import { PrismaModule } from '../shared/prisma/prisma.module';
import { QrSystemModule } from 'src/qr-system/qr-system.module';

@Module({
  imports: [PrismaModule, QrSystemModule],
  controllers: [AttendancesController],
  providers: [AttendancesService],
})
export class AttendancesModule {}
