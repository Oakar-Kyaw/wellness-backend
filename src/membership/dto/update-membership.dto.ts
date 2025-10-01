import { PartialType } from '@nestjs/mapped-types';
import { CreateMembershipDto } from './create-membership.dto';

export class UpdateMembershipassigmentDto extends PartialType(
  CreateMembershipDto,
) {}
