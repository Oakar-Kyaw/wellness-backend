import { PartialType } from '@nestjs/swagger';
import { CreateUserMembershipAssignmentDto } from './create-user-membership-assignment.dto';

export class UpdateUserMembershipAssignmentDto extends PartialType(
  CreateUserMembershipAssignmentDto,
) {}
