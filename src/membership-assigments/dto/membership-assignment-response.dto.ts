import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IGymPackageResponse } from '../../gym-packages/dto/gym-package-response.dto';
import { IUserInfoDto } from '../../users/dto/user-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';

export class IMembershipAssignmentInfoDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 2 })
  @Expose()
  memberId: number;

  @ApiProperty({ example: 3 })
  @Expose()
  packageId: number;

  @ApiProperty({ example: '2025-09-01T00:00:00.000Z' })
  @Expose()
  startDate: string;

  @ApiProperty({ example: '2025-12-01T00:00:00.000Z' })
  @Expose()
  endDate: string;

  @ApiProperty({ example: 'ACTIVE' })
  @Expose()
  status: string;

  @ApiProperty({ example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ example: 0, nullable: true })
  @Expose()
  trainerRate?: number | null;

  @ApiProperty({ type: () => IUserInfoDto })
  @Expose()
  @Type(() => IUserInfoDto)
  member: IUserInfoDto;

  @ApiProperty({ type: () => IUserInfoDto, nullable: true })
  @Expose()
  @Type(() => IUserInfoDto)
  trainer?: IUserInfoDto | null;

  @ApiProperty({ type: () => IGymPackageResponse })
  @Expose()
  @Type(() => IGymPackageResponse)
  package: IGymPackageResponse;

  @Expose()
  @ApiPropertyOptional({ example: '2', type: Number })
  brandId?: number;

  @ApiProperty({ type: () => IBrandResponse })
  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;
}

// Base response with generic success/message/data
class BaseMembershipAssignmentResponseDto<T> {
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
export class CreateMembershipAssignmentResponseDto extends BaseMembershipAssignmentResponseDto<IMembershipAssignmentInfoDto> {
  @ApiProperty({ example: 'CREATED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'CREATED_MEMBERSHIP_ASSIGNMENT';

  @ApiProperty({ type: () => IMembershipAssignmentInfoDto })
  @Type(() => IMembershipAssignmentInfoDto)
  declare data: IMembershipAssignmentInfoDto;
}

export class GetMembershipAssignmentByIDResponseDto extends BaseMembershipAssignmentResponseDto<IMembershipAssignmentInfoDto> {
  @ApiProperty({ example: 'CREATED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'GET_MEMBERSHIP_ASSIGNMENT_BY_ID';

  @ApiProperty({ type: () => IMembershipAssignmentInfoDto })
  @Type(() => IMembershipAssignmentInfoDto)
  declare data: IMembershipAssignmentInfoDto;
}

export class UpdateMembershipAssignmentResponseDto extends BaseMembershipAssignmentResponseDto<IMembershipAssignmentInfoDto> {
  @ApiProperty({ example: 'UPDATED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'UPDATED_MEMBERSHIP_ASSIGNMENT';

  @ApiProperty({ type: () => IMembershipAssignmentInfoDto })
  @Type(() => IMembershipAssignmentInfoDto)
  declare data: IMembershipAssignmentInfoDto;
}

export class DeleteMembershipAssignmentResponseDto extends BaseMembershipAssignmentResponseDto<IMembershipAssignmentInfoDto> {
  @ApiProperty({ example: 'DELETED_MEMBERSHIP_ASSIGNMENT' })
  message: string = 'DELETED_MEMBERSHIP_ASSIGNMENT';

  @ApiProperty({ type: () => IMembershipAssignmentInfoDto })
  @Type(() => IMembershipAssignmentInfoDto)
  declare data: IMembershipAssignmentInfoDto;
}

export class MembershipAssignmentListResponseDto extends BaseMembershipAssignmentResponseDto<
  IMembershipAssignmentInfoDto[]
> {
  @ApiProperty({ example: 'LIST_OF_MEMBERSHIP_ASSIGNMENTS' })
  message: string = 'LIST_OF_MEMBERSHIP_ASSIGNMENTS';

  @ApiProperty({ type: () => [IMembershipAssignmentInfoDto] })
  @Type(() => IMembershipAssignmentInfoDto)
  declare data: IMembershipAssignmentInfoDto[];
}
