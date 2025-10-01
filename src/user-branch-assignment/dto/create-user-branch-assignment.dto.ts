import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateUserBranchAssignmentDto {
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
    description: "Branch's ID",
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly branchId: number;
}
