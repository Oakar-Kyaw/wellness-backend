import { PartialType } from '@nestjs/swagger';
import { CreateUserBrandAssignmentDto } from './create-user-brand-assignment.dto';

export class UpdateUserBrandAssignmentDto extends PartialType(
  CreateUserBrandAssignmentDto,
) {}
