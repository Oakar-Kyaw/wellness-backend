import { ApiProperty } from '@nestjs/swagger';
import { CreateMembershipAssignmentDto } from './create-membershipassigment.dto';



export class CreateMembershipAssignmentResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'CREATED_MEMBERSHIP_ASSIGNMENT' })
  message: string;

  @ApiProperty({ type: () => CreateMembershipAssignmentDto })
  data: CreateMembershipAssignmentDto;
}

export class UpdateMembershipAssignmentResponseDto extends CreateMembershipAssignmentDto {
  @ApiProperty({ example: 'UPDATED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'UPDATED_MEMBERSHIP_ASSIGNMENT';
}

export class DeleteMembershipAssignmentResponseDto extends CreateMembershipAssignmentDto {
  @ApiProperty({ example: 'DELETED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'DELETED_MEMBERSHIP_ASSIGNMENT';
}

export class MembershipAssignmentListResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'LIST_OF_MEMBERSHIP_ASSIGNMENTS' })
  message: string;

  @ApiProperty({ type: () => [CreateMembershipAssignmentDto] })
  data: CreateMembershipAssignmentDto[];
}
