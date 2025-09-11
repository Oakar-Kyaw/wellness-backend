import { Transform, Expose } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsEnum,
  IsBoolean,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum Status {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
}

export class CreateMembershipAssignmentDto {
  @Expose()
  @IsNotEmpty()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiProperty({ example: 11 })
  readonly memberId: number;

  @Expose()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiProperty({ example: 2 })
  readonly packageId: number;

  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }) => (value ? new Date(value).toISOString() : null))
  @ApiProperty({
    example: '2025-09-01T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  readonly startDate: string;

  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }) => (value ? new Date(value).toISOString() : null))
  @ApiProperty({
    example: '2025-12-01T00:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  readonly endDate: string;

  @Expose()
  @IsOptional()
  @IsEnum(Status)
  @ApiPropertyOptional({ enum: Status, example: Status.ACTIVE })
  readonly status?: Status;

  @Expose()
  @IsOptional()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiPropertyOptional({ example: 11 })
  readonly trainerId?: number;

  @Expose()
  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ example: false })
  readonly isDeleted?: boolean;

  @Expose()
  @IsOptional()
  @IsInt()
  @Min(0)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiPropertyOptional({ example: 10000, minimum: 0 })
  readonly trainerRate?: number;

  @Expose()
  @IsOptional()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiPropertyOptional({ example: '2', type: Number })
  readonly brandId?: number;
}
