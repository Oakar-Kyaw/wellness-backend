import { PartialType } from '@nestjs/swagger';
import { CreateUserGymPackageAssignmentDto } from './create-user-gympackage-assignment.dto';

export class UpdateUserGympackageAssignmentDto extends PartialType(
  CreateUserGymPackageAssignmentDto,
) {}
