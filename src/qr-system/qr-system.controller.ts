import { Controller, Post, Body } from '@nestjs/common';
import { QrSystemService } from './qr-system.service';
import { CreateQrSystemDto } from './dto/create-qr-system.dto';

@Controller('api/v1/qr')
export class QrSystemController {
  constructor(private readonly qrSystemService: QrSystemService) {}

  @Post('check-in')
  checkQr(@Body() createQrSystemDto: CreateQrSystemDto) {
    return this.qrSystemService.check(createQrSystemDto);
  }
}
