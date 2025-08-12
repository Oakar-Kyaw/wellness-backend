import { IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// ----------- Request DTO -----------
export class LoginDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'supacart@gmail.com', required: false })
  email?: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: '555-555-5555', required: false })
  phone?: string;

  @IsString()
  @MinLength(6)
  @ApiProperty({ example: 'strongPassword123' })
  password: string;
}
