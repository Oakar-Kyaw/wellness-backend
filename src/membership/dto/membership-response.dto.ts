import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { UserMembershipAssignmentResponseDto } from 'src/user-membership-assignment/dto/user-membership-assignment-response.dto';

// Base response with generic success/message/data

class IMembershipDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Membership' })
  @Expose()
  title: string;

  @ApiProperty({ example: 'Membership Description' })
  @Expose()
  description: string;

  @ApiProperty({ example: 100000 })
  @Expose()
  price: number;

  @ApiProperty({ example: 30 })
  @Expose()
  durationDays: number;

  @ApiProperty({ example: '2025-01-01' })
  @Expose()
  createdAt: string;

  @ApiProperty({ example: '2025-01-01' })
  @Expose()
  updatedAt: string;

  @ApiProperty({ example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ type: () => IBrandResponse })
  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;

  @ApiProperty({ type: () => [UserMembershipAssignmentResponseDto] })
  @Expose()
  @Type(() => UserMembershipAssignmentResponseDto)
  user: UserMembershipAssignmentResponseDto[];
}

//export to model
export class IMembershipInfoDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Membership' })
  @Expose()
  title: string;

  @ApiProperty({ example: 'Membership Description' })
  @Expose()
  description: string;

  @ApiProperty({ example: 100000 })
  @Expose()
  price: number;

  @ApiProperty({ example: 30 })
  @Expose()
  durationDays: number;

  @ApiProperty({ type: () => IBrandResponse })
  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;
}

class BaseMembershipResponseDto<T> {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'MESSAGE_HERE' })
  @Expose()
  message: string;

  @ApiProperty({ type: Object })
  @Expose()
  data: T;
}

// Responses
export class CreateMembershipResponseDto extends BaseMembershipResponseDto<IMembershipDto> {
  @ApiProperty({ example: 'CREATED_MEMBERSHIP' })
  message: string = 'CREATED_MEMBERSHIP';

  @ApiProperty({ type: () => IMembershipDto })
  @Type(() => IMembershipDto)
  declare data: IMembershipDto;
}

export class GetMembershipByIDResponseDto extends BaseMembershipResponseDto<IMembershipDto> {
  @ApiProperty({ example: 'CREATED_MEMBERSHIP' })
  message: string = 'GET_MEMBERSHIP_BY_ID';

  @ApiProperty({ type: () => IMembershipDto })
  @Type(() => IMembershipDto)
  declare data: IMembershipDto;
}

export class UpdateMembershipResponseDto extends BaseMembershipResponseDto<IMembershipDto> {
  @ApiProperty({ example: 'UPDATED_MEMBERSHIP' })
  message: string = 'UPDATED_MEMBERSHIP';

  @ApiProperty({ type: () => IMembershipDto })
  @Type(() => IMembershipDto)
  declare data: IMembershipDto;
}

export class DeleteMembershipResponseDto extends BaseMembershipResponseDto<IMembershipDto> {
  @ApiProperty({ example: 'DELETED_MEMBERSHIP' })
  message: string = 'DELETED_MEMBERSHIP';

  @ApiProperty({ type: () => IMembershipDto })
  @Type(() => IMembershipDto)
  declare data: IMembershipDto;
}

export class MembershipListResponseDto extends BaseMembershipResponseDto<
  IMembershipDto[]
> {
  @ApiProperty({ example: 'LIST_OF_MEMBERSHIP' })
  message: string = 'LIST_OF_MEMBERSHIP';

  @ApiProperty({ type: () => [IMembershipDto] })
  @Type(() => IMembershipDto)
  declare data: IMembershipDto[];
}
