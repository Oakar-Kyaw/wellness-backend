import { PartialType } from '@nestjs/mapped-types';
import { CreateGympackageDto } from './create-gympackage.dto';

export class UpdateGympackageDto extends PartialType(CreateGympackageDto) {}
