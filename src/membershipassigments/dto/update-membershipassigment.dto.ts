import { PartialType } from '@nestjs/mapped-types';
import { CreateMembershipassigmentDto } from './create-membershipassigment.dto';

export class UpdateMembershipassigmentDto extends PartialType(CreateMembershipassigmentDto) {}
