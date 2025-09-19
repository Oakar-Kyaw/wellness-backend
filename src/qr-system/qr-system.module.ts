import { Module } from '@nestjs/common';
import { QrSystemService } from './qr-system.service';
import { QrSystemController } from './qr-system.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [QrSystemController],
  providers: [QrSystemService],
  exports: [QrSystemService],
})
export class QrSystemModule {}
