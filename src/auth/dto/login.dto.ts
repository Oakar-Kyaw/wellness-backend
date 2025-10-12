import { IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

// ----------- Request DTO -----------
export class LoginDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'admin@gmail.com', required: false })
  @Expose()
  email?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: '555-555-5555', required: false })
  @Expose()
  phone?: string;

  @IsString()
  @MinLength(6)
  @ApiProperty({ example: 'admin123' })
  @Expose()
  password: string;

  @IsOptional()
  @ApiProperty({example: 'tokenxxxxx'})
  @Expose()
  token: string
}
