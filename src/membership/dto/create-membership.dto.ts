import { Expose, Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMembershipDto {
  @Expose()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Premium Fitness Package' })
  readonly title: string;

  @Expose()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    example: 'Full access to gym and classes for 3 months',
  })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? null : typeof value === 'string' ? value.trim() : null,
  )
  readonly description?: string;

  @Expose()
  @IsNotEmpty()
  @IsInt()
  @Min(0)
  @ApiProperty({ example: 123000 })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? 0 : typeof value === 'string' ? Number(value) : null,
  )
  readonly price: number;

  @Expose()
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 90, minimum: 1 })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? 0 : typeof value === 'string' ? Number(value) : value,
  )
  readonly durationDays: number;

  @Expose()
  @IsOptional()
  @IsInt()
  @ApiPropertyOptional({ example: 3 })
  @Transform(({ value }: { value: unknown }) =>
    value === null ? null : typeof value === 'string' ? Number(value) : value,
  )
  readonly brandId: number;
}
