import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IMembershipInfoDto } from 'src/membership/dto/membership-response.dto';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';

export class UserMembershipAssignmentResponseDto {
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
    description: "Membership's ID",
    example: 1,
  })
  @Expose()
  membershipId: number;

  @ApiProperty({
    description: 'Start date of membership',
    example: '2024-01-15T00:00:00.000Z',
  })
  @Expose()
  startDate: Date;

  @ApiProperty({
    description: 'Price of membership assignment',
    example: 150000,
    nullable: true,
  })
  @Expose()
  price: number | null;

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
    description: 'Membership details',
    type: () => IMembershipInfoDto,
  })
  @Expose()
  @Type(() => IMembershipInfoDto)
  membership: IMembershipInfoDto;

  @ApiProperty({
    description: 'User details',
    type: () => IUserInfoDto,
  })
  @Expose()
  @Type(() => IUserInfoDto)
  user: IUserInfoDto;
}

export class UserMembershipAssignmentListResponseDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Membership Assignments retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'List of User-Membership Assignments',
    type: [UserMembershipAssignmentResponseDto],
  })
  @Expose()
  @Type(() => UserMembershipAssignmentResponseDto)
  data: UserMembershipAssignmentResponseDto[];
}

export class UserMembershipAssignmentResponseSingleDto {
  @ApiProperty({
    description: 'Indicates if the request was successful',
    example: true,
  })
  @Expose()
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'User-Membership Assignment retrieved successfully',
  })
  @Expose()
  message: string;

  @ApiProperty({
    description: 'User-Membership Assignment details',
    type: UserMembershipAssignmentResponseDto,
  })
  @Expose()
  @Type(() => UserMembershipAssignmentResponseDto)
  data: UserMembershipAssignmentResponseDto;
}
