import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { BrandStatus } from '@prisma/client';
import { IUserInfoDto } from 'src/users/dto/user-response.dto';
import { IAttendanceResponseDto } from 'src/attendances/dto/attendance-response.dto';

class BranchResponseDto {
  @Expose()
  @ApiProperty({ example: 'id' })
  id: number;

  @Expose()
  @ApiProperty({ example: 'Example Branch Name' })
  name: string;

  @Expose()
  @ApiProperty({ example: '09XXXXXX' })
  phone: string;

  @Expose()
  @ApiProperty({ example: 'Tamwe XXXXX' })
  address?: string;

  @Expose()
  @ApiProperty({
    example: `${BrandStatus.ACTIVE} | ${BrandStatus.SUSPENDED} | ${BrandStatus.TRIAL}`,
  })
  status?: BrandStatus;

  @Expose()
  @ApiProperty({ example: 1 })
  brandId: number;

  @Expose()
  @ApiProperty({ example: IBrandResponse })
  brand: IBrandResponse;

  @Expose()
  @ApiProperty({ example: '20xxx' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '20XXX' })
  updatedAt: Date;

  @Expose()
  @ApiProperty({ example: 'false' })
  isDeleted: boolean;

  @Expose()
  @Type(() => IUserInfoDto)
  @ApiProperty({ type: () => [IUserInfoDto] })
  users: IUserInfoDto[];

  @Expose()
  @Type(() => IAttendanceResponseDto)
  @ApiProperty({ type: () => [IAttendanceResponseDto] })
  attendances: IAttendanceResponseDto[];
}

class BranchResponse {
  @Expose()
  @ApiProperty({ example: 'false' })
  success: boolean;

  @Expose()
  @ApiProperty({ example: 'XXXX' })
  message: string;

  @Expose()
  data: BranchResponseDto | BranchResponseDto[];
}

export class AllBranchResponseDto extends BranchResponse {
  @Expose()
  @Type(() => BranchResponseDto)
  declare data: BranchResponseDto[];
}

export class BranchResponseByIDDto extends BranchResponse {
  @Expose()
  @Type(() => BranchResponseDto)
  declare data: BranchResponseDto;
}

//expose to model
export class IBranchResponse {
  @Expose()
  @ApiProperty({ example: 'id' })
  id: number;

  @Expose()
  @ApiProperty({ example: 'Example Branch Name' })
  name: string;

  @Expose()
  @ApiProperty({ example: '09XXXXXX' })
  phone: string;

  @Expose()
  @Type(() => IBrandResponse)
  @ApiProperty({ type: () => IBrandResponse })
  brand: IBrandResponse;
}
