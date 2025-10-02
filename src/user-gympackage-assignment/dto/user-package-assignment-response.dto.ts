import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IGymPackageInfoResponse } from 'src/gym-packages/dto/gym-package-response.dto';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';

export class UserGymPackageAssignmentResponseDto {
  @ApiProperty({
    description: 'Assignment ID',
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: "User's ID",
    example: 1,
  })
  @Expose()
  userId: number;

  @ApiProperty({
    description: "Gym Package's ID",
    example: 5,
  })
  @Expose()
  packageId: number;

  @ApiProperty({
    description: 'Soft delete flag',
    example: false,
  })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({
    description: 'Record creation timestamp',
    example: '2023-10-01T12:34:56.789Z',
  })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    description: 'Record last update timestamp',
    example: '2023-10-01T12:34:56.789Z',
  })
  @Expose()
  updatedAt: Date;

  @ApiProperty({
    description: 'Assignment start date',
    example: '2024-10-01T12:34:56.789Z',
  })
  @Expose()
  startDate: Date;

  @ApiProperty({
    description: 'Gym Package details',
    type: () => IGymPackageInfoResponse,
  })
  @Expose()
  @Type(() => IGymPackageInfoResponse)
  package: IGymPackageInfoResponse;

  @ApiProperty({
    description: 'User details',
    type: () => IUserInfoDto,
  })
  @Expose()
  @Type(() => IUserInfoDto)
  user: IUserInfoDto;
}

export class UserGymPackageAssignmentListResponseDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Gym Package Assignments retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'List of User-Gym Package Assignments',
    type: [UserGymPackageAssignmentResponseDto],
  })
  @Expose()
  @Type(() => UserGymPackageAssignmentResponseDto)
  data: UserGymPackageAssignmentResponseDto[];
}

export class UserGymPackageAssignmentResponseSingleDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Gym Package Assignment retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'User-Gym Package Assignment details',
    type: UserGymPackageAssignmentResponseDto,
  })
  @Expose()
  @Type(() => UserGymPackageAssignmentResponseDto)
  data: UserGymPackageAssignmentResponseDto;
}
