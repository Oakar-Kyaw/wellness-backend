import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IGymPackageInfoResponse } from 'src/gym-packages/dto/gym-package-response.dto';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';

export class TrainerGymPackageAssignmentResponseDto {
  @ApiProperty({ description: 'Assignment ID', example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ description: "Trainer's ID", example: 10 })
  @Expose()
  trainerId: number;

  @ApiProperty({ description: 'Gym Package ID', example: 22 })
  @Expose()
  packageId: number;

  @ApiPropertyOptional({
    description: 'Trainer rate for this package',
    example: 50000,
    nullable: true,
  })
  @Expose()
  trainerRate?: number | null;

  @ApiProperty({ description: 'Soft delete flag', example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({
    description: 'Record creation timestamp',
    example: '2025-09-30T12:34:56.789Z',
  })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    description: 'Record last update timestamp',
    example: '2025-09-30T12:34:56.789Z',
  })
  @Expose()
  updatedAt: Date;

  // If you want to embed Trainer or Package info, add here:
  @ApiProperty({ description: 'Trainer details', type: () => IUserInfoDto })
  @Expose()
  @Type(() => IUserInfoDto)
  trainer: IUserInfoDto;

  @ApiProperty({
    description: 'Gym Package details',
    type: () => IGymPackageInfoResponse,
  })
  @Expose()
  @Type(() => IGymPackageInfoResponse)
  package: IGymPackageInfoResponse;
}

export class TrainerGymPackageAssignmentListResponseDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'Trainer-GymPackage Assignments retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'List of Trainer-GymPackage Assignments',
    type: [TrainerGymPackageAssignmentResponseDto],
  })
  @Expose()
  @Type(() => TrainerGymPackageAssignmentResponseDto)
  data: TrainerGymPackageAssignmentResponseDto[];
}

export class TrainerGymPackageAssignmentResponseSingleDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'Trainer-GymPackage Assignment retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'Trainer-GymPackage Assignment details',
    type: TrainerGymPackageAssignmentResponseDto,
  })
  @Expose()
  @Type(() => TrainerGymPackageAssignmentResponseDto)
  data: TrainerGymPackageAssignmentResponseDto;
}
