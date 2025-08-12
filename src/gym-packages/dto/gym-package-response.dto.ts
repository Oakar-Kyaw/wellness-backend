import { ApiProperty } from '@nestjs/swagger';

export class MembershipAssignmentResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 11 })
  memberId: number;

  @ApiProperty({ example: 2 })
  packageId: number;

  @ApiProperty({ example: '2025-09-01T00:00:00.000Z' })
  startDate: string;

  @ApiProperty({ example: '2025-12-01T00:00:00.000Z' })
  endDate: string;

  @ApiProperty({ example: 'ACTIVE' })
  status: string;

  @ApiProperty({ example: 11, nullable: true })
  trainerId?: number;

  @ApiProperty({ example: false })
  isDeleted: boolean;

  @ApiProperty({ example: 10000, nullable: true })
  trainerRate?: number;
}

export class GymPackageResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Premium Fitness Package' })
  title: string;

  @ApiProperty({ example: 'Full access to gym and classes for 3 months', required: false })
  description?: string;

  @ApiProperty({ example: 299 })
  price: number;

  @ApiProperty({ example: 90 })
  durationDays: number;

  @ApiProperty({ example: 5, nullable: true })
  createdById?: number;

  @ApiProperty({ example: false })
  isDeleted: boolean;

  @ApiProperty({ type: () => [MembershipAssignmentResponseDto], required: false })
  assignments?: MembershipAssignmentResponseDto[];
}

export class CreateGymPackageResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'CREATED_GYM_PACKAGE' })
  message: string;

  @ApiProperty({ type: () => GymPackageResponseDto })
  data: GymPackageResponseDto;
}


export class UpdateGymPackageResponseDto extends CreateGymPackageResponseDto {
  @ApiProperty({ example: 'UPDATED_GYM_PACKAGE' })
  message: string = 'UPDATED_GYM_PACKAGE';
}

export class DeleteGymPackageResponseDto extends CreateGymPackageResponseDto {
  @ApiProperty({ example: 'DELETED_GYM_PACKAGE' })
  message: string = 'DELETED_GYM_PACKAGE';
}

export class GymPackageListResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'LIST_OF_GYM_PACKAGES' })
  message: string;

  @ApiProperty({ type: () => [GymPackageResponseDto] })
  data: GymPackageResponseDto[];
}
