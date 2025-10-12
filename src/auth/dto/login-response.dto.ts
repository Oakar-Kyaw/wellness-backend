// src/auth/dto/login-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Expose, Type } from 'class-transformer';
import { UserBranchAssignmentResponseDto } from 'src/user-branch-assignment/dto/user-branch-assignment-response.dto';
import { UserBrandAssignmentResponseDto } from 'src/user-brand-assignment/dto/user-brand-assignment-response.dto';

export class LoginUserResponseDto {
  @ApiProperty({ example: 12 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Admin' })
  @Expose()
  name: string;

  @ApiProperty({ example: 'admin@gmail.com' })
  @Expose()
  email: string;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  phone: string;

  @ApiProperty({example: `${Role.ADMIN} | ${Role.MEMBER} | ${Role.TRAINER}` })
  @Expose()
  role: Role

  @ApiProperty({example: true})
  @Expose()
  isVerified: boolean;

  @ApiProperty({ example: '1' })
  @Expose()
  brandId: number;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  branchId: number;

  //for member, brand and branch will be arrray
  @ApiProperty({ type: () => [UserBrandAssignmentResponseDto] })
  @Expose()
  @Type(() => UserBrandAssignmentResponseDto)
  memberBrands: UserBrandAssignmentResponseDto[];

  @ApiProperty({ type: () => [UserBranchAssignmentResponseDto] })
  @Expose()
  @Type(() => UserBranchAssignmentResponseDto)
  memberBranches: UserBranchAssignmentResponseDto[];
}

export class LoginResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'Login Successful' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => LoginUserResponseDto })
  @Expose()
  @Type(() => LoginUserResponseDto) // ✅ ensures nested transformation
  data: LoginUserResponseDto;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @Expose()
  access_token: string;

  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  @Expose()
  refresh_token: string;
}

export class LogOutResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'Logout Successful' })
  @Expose()
  message: string;
}
