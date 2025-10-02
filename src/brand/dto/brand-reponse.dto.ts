import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { BrandStatus } from '@prisma/client';
import { IBranchResponse } from 'src/branch/dto/branch-response.dto';
import { UserBrandAssignmentResponseDto } from 'src/user-brand-assignment/dto/user-brand-assignment-response.dto';

export class BrandResponseWithRelationsDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Supacart Fitness' })
  @Expose()
  name: string;

  @ApiProperty({ example: 'https://example.com/logo.png', nullable: true })
  @Expose()
  logoUrl?: string;

  @ApiProperty({ example: 'info@supacart.com', nullable: true })
  @Expose()
  email?: string;

  @ApiProperty({ example: '09555666777' })
  @Expose()
  phone: string;

  @ApiProperty({ example: '123 Main Street, Yangon', nullable: true })
  @Expose()
  address?: string;

  @ApiProperty({ example: 'ACTIVE', enum: BrandStatus })
  @Expose()
  status: BrandStatus;

  @ApiProperty({ example: '2025-08-12T07:38:22.457Z' })
  @Expose()
  createdAt: string;

  @ApiProperty({ example: '2025-08-12T11:36:49.204Z' })
  @Expose()
  updatedAt: string;

  @ApiProperty({ example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ type: () => [UserBrandAssignmentResponseDto], nullable: true })
  @Expose()
  @Type(() => UserBrandAssignmentResponseDto)
  users?: UserBrandAssignmentResponseDto[];

  @ApiProperty({ type: () => [IBranchResponse], nullable: true })
  @Expose()
  @Type(() => IBranchResponse)
  branches: IBranchResponse[];
}
//export to other model
export class IBrandResponse {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Supacart Fitness' })
  @Expose()
  name: string;

  @ApiProperty({ example: 'info@supacart.com', nullable: true })
  @Expose()
  email?: string;

  @ApiProperty({ example: '09555666777' })
  @Expose()
  phone: string;

  @ApiProperty({ example: 'ACTIVE', enum: BrandStatus })
  @Expose()
  status: BrandStatus;

  @ApiProperty({ type: () => [IBranchResponse], nullable: true })
  @Expose()
  @Type(() => IBranchResponse)
  branches: IBranchResponse[];
}

export class CreatedBrandResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'CREATED_BRAND' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => BrandResponseWithRelationsDto })
  @Expose()
  @Type(() => BrandResponseWithRelationsDto)
  data: BrandResponseWithRelationsDto;
}

export class AllBrandResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'LIST_ALL_BRAND' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => [BrandResponseWithRelationsDto] })
  @Expose()
  @Type(() => BrandResponseWithRelationsDto)
  data: BrandResponseWithRelationsDto[];
}

export class BrandByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'BRAND_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => BrandResponseWithRelationsDto })
  @Expose()
  @Type(() => BrandResponseWithRelationsDto)
  data: BrandResponseWithRelationsDto;
}

export class UpdateBrandByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'UPDATE_BRAND_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => BrandResponseWithRelationsDto })
  @Expose()
  @Type(() => BrandResponseWithRelationsDto)
  data: BrandResponseWithRelationsDto;
}

export class DeleteBrandByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'DELETE_BRAND_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => BrandResponseWithRelationsDto })
  @Expose()
  @Type(() => BrandResponseWithRelationsDto)
  data: BrandResponseWithRelationsDto;
}
