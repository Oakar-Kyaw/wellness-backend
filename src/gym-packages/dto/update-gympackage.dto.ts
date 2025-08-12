import { PartialType } from '@nestjs/mapped-types';
import { CreateGymPackageDto } from './create-gympackage.dto';

export class UpdateGympackageDto extends PartialType(CreateGymPackageDto) {}
