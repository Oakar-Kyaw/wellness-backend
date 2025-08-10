import { Transform, Expose, Type } from "class-transformer";
import { 
  IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, 
  IsDateString, IsNumber, IsArray, IsInt, ValidateIf, IsBoolean, 
  ValidateNested
} from "class-validator";
import { Role } from "@prisma/client";
import { CreateAttendanceDto } from "src/attendances/dto/create-attendance.dto";

export class CreateUserWithProfileDto {
  // -------- User Base --------
  @Expose()
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  readonly name: string;

  @Expose()
  @IsNotEmpty()
  @IsEmail()
  @Transform(({ value }) => (typeof value === 'string' ? value.toLowerCase() : value))
  readonly email: string;

  @Expose()
  @IsNotEmpty()
  @IsEnum(Role)
  readonly role: Role;

  @Expose()
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  readonly password: string;

  @Expose()
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  readonly phone: string;

  // -------- Soft-delete flag --------
  @Expose()
  @IsOptional()
  @IsBoolean()
  readonly isDeleted?: boolean;

  // -------- Member-only fields --------
  @Expose()
  @ValidateIf(o => o.role === Role.MEMBER)
  @IsOptional()
  @IsDateString()
  readonly dateOfBirth?: string;

  @Expose()
  @ValidateIf(o => o.role === Role.MEMBER)
  @IsOptional()
  @IsNumber()
  readonly weight?: number;

  @Expose()
  @ValidateIf(o => o.role === Role.MEMBER)
  @IsOptional()
  @IsNumber()
  readonly height?: number;

  // -------- Trainer-only fields --------
  @Expose()
  @ValidateIf(o => o.role === Role.TRAINER)
  @IsOptional()
  @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  readonly bio?: string;

  @Expose()
  @ValidateIf(o => o.role === Role.TRAINER)
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  readonly specialties?: string[];

  @Expose()
  @ValidateIf(o => o.role === Role.TRAINER)
  @IsOptional()
  @IsInt()
  readonly yearsOfExp?: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateAttendanceDto)
  readonly attendances?: CreateAttendanceDto[];
}
