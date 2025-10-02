import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

export class CreateTrainerGympackageAssignmentDto {
  @ApiProperty({
    description: "Trainer's ID (the trainer being assigned the package)",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly trainerId: number;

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

  @ApiProperty({
    description: 'Rate of the trainer for this package assignment',
    example: 50000,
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
  trainerRate?: number;
}
