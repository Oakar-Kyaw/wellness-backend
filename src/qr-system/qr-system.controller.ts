import { Controller, Post, Body } from '@nestjs/common';
import { QrSystemService } from './qr-system.service';
import { CreateQrSystemDto } from './dto/create-qr-system.dto';

@Controller('api/v1/qr-system')
export class QrSystemController {
  constructor(private readonly qrSystemService: QrSystemService) {}

  @Post()
  create(@Body() createQrSystemDto: CreateQrSystemDto) {
    return this.qrSystemService.create(createQrSystemDto);
  }
}
