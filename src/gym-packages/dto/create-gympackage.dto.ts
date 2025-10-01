import { Expose, Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGymPackageDto {
  @Expose()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: 'Premium Fitness Package' })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? null : typeof value === 'string' ? value.trim() : null,
  )
  readonly title: string;

  @Expose()
  @IsNotEmpty()
  @IsInt()
  @ApiPropertyOptional({
    example: 'Full access to gym and classes for 3 months',
  })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? 0 : typeof value === 'string' ? Number(value) : value,
  )
  readonly price: number;

  @Expose()
  @IsOptional()
  @IsInt()
  @ApiProperty({ example: '90', description: 'Duration in days' })
  durationDays: number;

  @Expose()
  @IsOptional()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    value === null ? null : typeof value === 'string' ? Number(value) : value,
  )
  @ApiPropertyOptional({ example: '2', type: Number })
  readonly brandId?: number;
}
