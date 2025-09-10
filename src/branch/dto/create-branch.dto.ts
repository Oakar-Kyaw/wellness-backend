import {
  IsString,
  IsOptional,
  IsEnum,
  IsInt,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { BrandStatus } from '@prisma/client';
import { Expose, Transform, Type } from 'class-transformer';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';
import { IAttendanceResponseDto } from 'src/attendances/dto/attendance-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBranchDto {
  @Expose()
  @IsString()
  @ApiProperty({ example: 'Example Branch Name' })
  name: string;

  @Expose()
  @IsString()
  @ApiProperty({ example: '09XXXXXX' })
  phone: string;

  @Expose()
  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'Tamwe XXXXX' })
  address?: string;

  @Expose()
  @IsEnum(BrandStatus)
  @ApiProperty({
    example: `${BrandStatus.ACTIVE} | ${BrandStatus.SUSPENDED} | ${BrandStatus.TRIAL}`,
  })
  status?: BrandStatus;

  @Expose()
  @IsInt()
  @Transform(({ value }) => {
    if (typeof value === 'string') return Number(value);
    if (typeof value === 'number') return value;
    return null;
  })
  @ApiProperty({ example: 1 })
  brandId: number;

  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IUserInfoDto)
  @ApiProperty({ type: () => [IUserInfoDto] })
  users: IUserInfoDto[];

  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IAttendanceResponseDto)
  @ApiProperty({ type: () => [IAttendanceResponseDto] })
  attendances: IAttendanceResponseDto[];
}
