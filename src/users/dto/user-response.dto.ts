import { Exclude, Expose, Transform, Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsString,
  IsOptional,
  IsArray,
  IsInt,
  IsNumber,
  IsDateString,
  IsBoolean,
  ValidateNested,
} from 'class-validator';
import { Role } from '@prisma/client';
import { CreateAttendanceDto } from 'src/attendances/dto/create-attendance.dto';
import { CreateGymPackageDto } from 'src/gym-packages/dto/create-gympackage.dto';
import { CreateMembershipAssignmentDto } from 'src/membership-assigments/dto/create-membershipassigment.dto';

export class UserResponseDto {
  @Expose()
  @IsString()
  readonly id: string;

  @Expose()
  @IsString()
  @Transform(({ value }) => value?.trim())
  readonly name: string;

  @Expose()
  @IsEmail()
  @Transform(({ value }) => value?.toLowerCase())
  readonly email: string;

  @Expose()
  @IsEnum(Role)
  readonly role: Role;

  @Expose()
  @IsString()
  @Transform(({ value }) => value?.trim())
  readonly phone: string;

  // ---- Member-only fields (Member + Admin) ----
  @Expose()
  @IsOptional()
  @IsDateString()
  readonly dateOfBirth?: string;

  @Expose()
  @IsOptional()
  @IsNumber()
  readonly weight?: number;

  @Expose()
  @IsOptional()
  @IsNumber()
  readonly height?: number;

  // ---- Trainer-only fields (Trainer + Admin) ----
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  readonly bio?: string;

  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  readonly specialties?: string[];

  @Expose()
  @IsOptional()
  @IsInt()
  readonly yearsOfExp?: number;

  // Add isDeleted field
  @Expose()
  @IsOptional()
  @IsBoolean()
  readonly isDeleted?: boolean;

  @Exclude()
  readonly password: string;

  // ---- Attendance ----
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateAttendanceDto)
  readonly attendances?: CreateAttendanceDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateGymPackageDto)
  readonly gymPackages?: CreateGymPackageDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateMembershipAssignmentDto)
  readonly memberships?: CreateMembershipAssignmentDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateMembershipAssignmentDto)
  readonly trainerMemberships?: CreateMembershipAssignmentDto[];  
  
  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
