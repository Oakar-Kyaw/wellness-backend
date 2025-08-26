import { Expose, Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsEmail,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BrandStatus } from '@prisma/client';

export class CreateBrandDto {
  @Expose()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Supacart Fitness' })
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  readonly name: string;

  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  readonly logoUrl?: string;

  @Expose()
  @IsOptional()
  @IsEmail()
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  @ApiPropertyOptional({ example: 'info@supacart.com' })
  readonly email?: string;

  @Expose()
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  @ApiProperty({ example: '09555666777' })
  readonly phone: string;

  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  @ApiPropertyOptional({ example: '123 Main Street, Yangon' })
  readonly address?: string;

  @Expose()
  @IsOptional()
  @IsEnum(BrandStatus)
  @Transform(({ value }: { value: string | undefined }) =>
    value ? value : null,
  )
  @ApiPropertyOptional({ example: BrandStatus.ACTIVE, enum: BrandStatus })
  readonly status?: BrandStatus;
}
