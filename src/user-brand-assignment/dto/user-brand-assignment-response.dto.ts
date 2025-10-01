import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';

export class UserBrandAssignmentResponseDto {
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
    description: "Brand's ID",
    example: 1,
  })
  @Expose()
  brandId: number;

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
    description: 'Brand details',
    type: () => IBrandResponse,
  })
  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;

  @ApiProperty({
    description: 'User details',
    type: () => IUserInfoDto,
  })
  @Expose()
  @Type(() => IUserInfoDto)
  user: IUserInfoDto;
}

export class UserBrandAssignmentListResponseDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Brand Assignments retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'List of User-Brand Assignments',
    type: [UserBrandAssignmentResponseDto],
  })
  @Expose()
  @Type(() => UserBrandAssignmentResponseDto)
  data: UserBrandAssignmentResponseDto[];
}

export class UserBrandAssignmentResponseSingleDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Brand Assignment retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'User-Brand Assignment details',
    type: UserBrandAssignmentResponseDto,
  })
  @Expose()
  @Type(() => UserBrandAssignmentResponseDto)
  data: UserBrandAssignmentResponseDto;
}
