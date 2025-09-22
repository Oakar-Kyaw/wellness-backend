import { PartialType } from '@nestjs/swagger';
import { CreateQrSystemDto } from './create-qr-system.dto';

export class UpdateQrSystemDto extends PartialType(CreateQrSystemDto) {}
