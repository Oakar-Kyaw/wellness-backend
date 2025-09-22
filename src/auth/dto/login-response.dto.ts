// src/auth/dto/login-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IBranchResponse } from 'src/branch/dto/branch-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';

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

  @ApiProperty({ example: '1' })
  @Expose()
  brandId: number;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  branchId: number;

  @ApiProperty({ type: () => [IBrandResponse], required: false })
  @Expose()
  @Type(() => IBrandResponse)
  memberBrandList: IBrandResponse[];

  @ApiProperty({ type: () => [IBranchResponse], required: false })
  @Expose()
  @Type(() => IBranchResponse)
  memberBranchList: IBranchResponse[];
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
