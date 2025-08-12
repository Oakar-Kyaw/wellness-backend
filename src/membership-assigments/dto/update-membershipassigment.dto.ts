import { PartialType } from '@nestjs/mapped-types';
import { CreateMembershipAssignmentDto } from './create-membershipassigment.dto';

export class UpdateMembershipassigmentDto extends PartialType(CreateMembershipAssignmentDto) {}
