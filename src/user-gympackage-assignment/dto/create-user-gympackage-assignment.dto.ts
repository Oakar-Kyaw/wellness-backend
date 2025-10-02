import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateUserGymPackageAssignmentDto {
  @ApiProperty({
    description: "User's ID (the member being assigned the package)",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly memberId: number;

  @ApiProperty({
    description: 'Start date of the Gym Package assignment',
    example: '2024-10-01T12:34:56.789Z',
  })
  @Expose()
  @IsNotEmpty()
  readonly startDate: Date;

  @ApiProperty({
    description: 'ID of the Gym Package being assigned',
    example: 5,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly packageId: number;
}
