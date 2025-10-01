import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { TrainerGymPackageAssignmentResponseDto } from 'src/trainer-gympackage-assignment/dto/trainer-gympackage-assignment-response.dto';
import { UserGymPackageAssignmentResponseDto } from 'src/user-gympackage-assignment/dto/user-package-assignment-response.dto';

export class GymPackageresponseWithDto {
  @Expose()
  @ApiProperty({ example: 1 })
  readonly id: number;

  @Expose()
  @ApiPropertyOptional({ example: 'Premium Fitness Package' })
  readonly title: string;

  @Expose()
  @ApiPropertyOptional({
    example: 'Full access to gym and classes for 3 months',
  })
  readonly price: number;

  @Expose()
  @ApiProperty({ example: false })
  readonly isDeleted: boolean;

  @Expose()
  @ApiProperty({ example: '90', description: 'Duration in days' })
  durationDays: number;

  @Expose()
  @ApiPropertyOptional({ example: '2', type: Number })
  readonly brandId?: number;

  @Expose()
  @ApiProperty({ example: '2024-10-01T12:34:56.789Z' })
  readonly createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2024-10-01T12:34:56.789Z' })
  readonly updatedAt: Date;

  @ApiProperty({
    description: 'Brand details',
    type: () => IBrandResponse,
    nullable: true,
  })
  @Expose()
  @Type(() => IBrandResponse)
  brand?: IBrandResponse | null;

  @ApiPropertyOptional({
    description: 'user associated with this Gym Package',
    type: () => [UserGymPackageAssignmentResponseDto],
  })
  @Expose()
  @Type(() => UserGymPackageAssignmentResponseDto)
  member_package: UserGymPackageAssignmentResponseDto[];

  @ApiPropertyOptional({
    description: 'trainer associated with this Gym Package',
    type: () => [TrainerGymPackageAssignmentResponseDto],
  })
  @Expose()
  @Type(() => TrainerGymPackageAssignmentResponseDto)
  trainer_package: TrainerGymPackageAssignmentResponseDto[];
}

//expose for other model
export class IGymPackageInfoResponse {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Family Package' })
  @Expose()
  title: string;

  @Expose()
  @ApiPropertyOptional({ example: 3 })
  price: number;

  @Expose()
  @ApiPropertyOptional({ example: 5 })
  durationDays: number;
}

export class GymPackageListResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'LIST_OF_GYM_PACKAGES' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => [GymPackageresponseWithDto] })
  @Expose()
  @Type(() => GymPackageresponseWithDto)
  data: GymPackageresponseWithDto[];
}

export class CreatedGymPackageResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'CREATED_GYM_PACKAGE' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageresponseWithDto })
  @Expose()
  @Type(() => GymPackageresponseWithDto)
  data: GymPackageresponseWithDto;
}

export class GymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageresponseWithDto })
  @Expose()
  @Type(() => GymPackageresponseWithDto)
  data: GymPackageresponseWithDto;
}

export class UpdateGymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'UPDATE_GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageresponseWithDto })
  @Expose()
  @Type(() => GymPackageresponseWithDto)
  data: GymPackageresponseWithDto;
}

export class DeleteGymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'DELETE_GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageresponseWithDto })
  @Expose()
  @Type(() => GymPackageresponseWithDto)
  data: GymPackageresponseWithDto;
}
