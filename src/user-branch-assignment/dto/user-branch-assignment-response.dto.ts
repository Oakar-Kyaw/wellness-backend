import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IBranchResponse } from 'src/branch/dto/branch-response.dto';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';

export class UserBranchAssignmentResponseDto {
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
    description: "Branch's ID",
    example: 1,
  })
  @Expose()
  branchId: number;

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
    description: 'Branch details',
    type: () => IBranchResponse,
  })
  @Expose()
  @Type(() => IBranchResponse)
  branch: IBranchResponse;

  @ApiProperty({
    description: 'User details',
    type: () => IUserInfoDto,
  })
  @Expose()
  @Type(() => IUserInfoDto)
  user: IUserInfoDto;
}

export class UserBranchAssignmentListResponseDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Branch Assignments retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'List of User-Branch Assignments',
    type: [UserBranchAssignmentResponseDto],
  })
  @Expose()
  @Type(() => UserBranchAssignmentResponseDto)
  data: UserBranchAssignmentResponseDto[];
}

export class UserBranchAssignmentResponseSingleDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Branch Assignment retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'User-Branch Assignment details',
    type: UserBranchAssignmentResponseDto,
  })
  @Expose()
  @Type(() => UserBranchAssignmentResponseDto)
  data: UserBranchAssignmentResponseDto;
}
