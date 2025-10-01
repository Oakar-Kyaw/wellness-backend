import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateUserMembershipAssignmentDto {
  @ApiProperty({
    description: "User's ID",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly userId: number;

  @ApiProperty({
    description: "Membership's ID",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly membershipId: number;

  @ApiProperty({
    description: 'Start date of membership',
    example: '2024-01-15T00:00:00.000Z',
  })
  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? new Date(value).toISOString() : value,
  )
  readonly startDate: Date;

  @ApiProperty({
    description: 'end date of membership',
    example: '2024-01-15T00:00:00.000Z',
  })
  @Expose()
  @IsOptional()
  @IsDateString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? new Date(value).toISOString() : value,
  )
  endDate?: Date;

  @ApiPropertyOptional({
    description: 'Price of membership assignment',
    example: 150000,
  })
  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    value === null || value === undefined
      ? null
      : typeof value === 'string'
        ? Number(value)
        : value,
  )
  readonly price?: number;

  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    value === null || value === undefined
      ? null
      : typeof value === 'string'
        ? Number(value)
        : value,
  )
  brandId?: number;

  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    value === null || value === undefined
      ? null
      : typeof value === 'string'
        ? Number(value)
        : value,
  )
  branchId?: number;
}
