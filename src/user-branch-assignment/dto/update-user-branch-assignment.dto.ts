import { PartialType } from '@nestjs/swagger';
import { CreateUserBranchAssignmentDto } from './create-user-branch-assignment.dto';

export class UpdateUserBranchAssignmentDto extends PartialType(
  CreateUserBranchAssignmentDto,
) {}
