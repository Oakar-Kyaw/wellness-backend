import { Expose, Type } from "class-transformer";
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsBoolean,
  Min,
  ValidateNested,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { CreateMembershipAssignmentDto } from "../../membership-assigments/dto/create-membershipassigment.dto";

export class CreateGymPackageDto {
  @Expose()
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: "Premium Fitness Package" })
  readonly title: string;

  @Expose()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ example: "Full access to gym and classes for 3 months" })
  readonly description?: string;

  @Expose()
  @IsNotEmpty()
  @IsInt()
  @Min(0)
  @ApiProperty({ example: 299, minimum: 0 })
  readonly price: number;

  @Expose()
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 90, minimum: 1 })
  readonly durationDays: number;

  @Expose()
  @IsOptional()
  @IsInt()
  @ApiPropertyOptional({ example: 5 })
  readonly createdById?: number;

  @Expose()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateMembershipAssignmentDto)
  readonly assignments?: CreateMembershipAssignmentDto[];
}