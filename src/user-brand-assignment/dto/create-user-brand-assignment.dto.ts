import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateUserBrandAssignmentDto {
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
    description: "Brand's ID",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly brandId: number;
}
