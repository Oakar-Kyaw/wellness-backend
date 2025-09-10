import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IMembershipAssignmentInfoDto } from '../../membership-assigments/dto/membership-assignment-response.dto';
import { IUserInfoDto } from '../../users/dto/user-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';

export class GymPackageResponseWithRelationsDto {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Group Package' })
  @Expose()
  title: string;

  @ApiProperty({
    example: 'Trainer-led group sessions for small groups',
    nullable: true,
  })
  @Expose()
  description?: string;

  @ApiProperty({ example: 90000 })
  @Expose()
  price: number;

  @ApiProperty({ example: 75 })
  @Expose()
  durationDays: number;

  @ApiProperty({ example: '2025-08-12T07:38:22.457Z' })
  @Expose()
  createdAt: string;

  @ApiProperty({ example: '2025-08-12T11:36:49.204Z' })
  @Expose()
  updatedAt: string;

  @ApiProperty({ example: 4, nullable: true })
  @Expose()
  createdById?: number;

  @ApiProperty({ example: `${false} | ${true}` })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ type: () => [IMembershipAssignmentInfoDto], nullable: true })
  @Expose()
  @Type(() => IMembershipAssignmentInfoDto)
  assignments?: IMembershipAssignmentInfoDto[];

  @ApiProperty({ type: () => IUserInfoDto, nullable: true })
  @Expose()
  @Type(() => IUserInfoDto)
  createdBy?: IUserInfoDto;

  @Expose()
  @ApiProperty({ example: 3 })
  brandId: number;

  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;
}

//expose for other model
export class IGymPackageResponse {
  @ApiProperty({ example: 1 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'Family Package' })
  @Expose()
  title: string;

  @ApiProperty({
    example: 'Trainer-led group sessions for family groups',
    nullable: true,
  })
  @Expose()
  description?: string;

  @ApiProperty({ example: 90000 })
  @Expose()
  price: number;

  @ApiProperty({ example: 65 })
  @Expose()
  durationDays: number;

  @ApiProperty({ example: `${false} | ${true}` })
  @Expose()
  isDeleted: boolean;
}

export class GymPackageListResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'LIST_OF_GYM_PACKAGES' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => [GymPackageResponseWithRelationsDto] })
  @Expose()
  @Type(() => GymPackageResponseWithRelationsDto)
  data: GymPackageResponseWithRelationsDto[];
}

export class CreatedGymPackageResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'CREATED_GYM_PACKAGE' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageResponseWithRelationsDto })
  @Expose()
  @Type(() => GymPackageResponseWithRelationsDto)
  data: GymPackageResponseWithRelationsDto;
}

export class GymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageResponseWithRelationsDto })
  @Expose()
  @Type(() => GymPackageResponseWithRelationsDto)
  data: GymPackageResponseWithRelationsDto;
}

export class UpdateGymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'UPDATE_GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageResponseWithRelationsDto })
  @Expose()
  @Type(() => GymPackageResponseWithRelationsDto)
  data: GymPackageResponseWithRelationsDto;
}

export class DeleteGymPackageByIDResponseDto {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'DELETE_GYM_PACKAGE_BY_ID' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => GymPackageResponseWithRelationsDto })
  @Expose()
  @Type(() => GymPackageResponseWithRelationsDto)
  data: GymPackageResponseWithRelationsDto;
}
