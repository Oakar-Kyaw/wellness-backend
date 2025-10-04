/* eslint-disable */
import { Transform, Expose, Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  IsDateString,
  IsNumber,
  IsArray,
  IsInt,
  ValidateIf,
  IsBoolean,
} from 'class-validator';
import { Gender, Role, MaritalStatus } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class CreateUserWithProfileDto {
  // -------- User Base --------
  @ApiProperty({
    description: "User's full name",
    example: 'John Doe',
  })
  @Expose()
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  readonly name: string;

  @ApiProperty({
    description: "User's email address",
    example: 'john.doe@example.com',
  })
  @Expose()
  @IsNotEmpty()
  @IsEmail()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toLowerCase() : value,
  )
  readonly email: string;

  @ApiProperty({
    description: "User's address",
    example: 'Noxx',
  })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : null,
  )
  readonly address: string;

  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : null,
  )
  readonly token: string;

  @ApiProperty({
    description: 'Role of the user',
    enum: Role,
    example: `${Role.MEMBER} | ${Role.TRAINER} | ${Role.ADMIN}`,
  })
  @Expose()
  @IsNotEmpty()
  @IsEnum(Role)
  readonly role: Role;

  @ApiProperty({
    description: 'Marital Status of the user',
    enum: MaritalStatus,
    example: `${MaritalStatus.SINGLE} | ${MaritalStatus.MARRIED}`,
  })
  @Expose()
  @IsOptional()
  @IsEnum(MaritalStatus)
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  readonly maritalStatus: MaritalStatus;

  @ApiProperty({
    description: 'NRC Number',
    example: '3/pkn(n)xxxx',
  })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  readonly identification: string;

  @ApiProperty({
    description: 'User password',
    minLength: 6,
    example: 'strongPassword123',
  })
  @Expose()
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  readonly password: string;

  @ApiProperty({
    description: 'User phone number',
    example: '+95-097876877868',
  })
  @Expose()
  @IsNotEmpty()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  readonly phone: string;

  @Expose()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'User occupation',
    example: 'Software Engineer',
  })
  occupation: string;

  @Expose()
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'User referral source',
    example: 'Friend, Online Ad, Social Media, Other',
  })
  referralSource: string;

  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ApiPropertyOptional({
    description: 'User fitness goals',
    example: ['Lose weight', 'Build muscle', 'Improve endurance', 'other'],
  })
  fitnessGoal: string[];

  // -------- Soft-delete flag --------
  @ApiPropertyOptional({
    description: 'Soft delete flag',
    default: false,
    example: false,
  })
  @Expose()
  @IsOptional()
  @IsBoolean()
  readonly isDeleted?: boolean;

  @ApiPropertyOptional({
    description: 'brand id for multi-tent',
    example: 1,
  })
  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    !value ? null : typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly brandId?: number;

  @ApiPropertyOptional({
    description: 'brand id for multi-tent',
    example: 1,
  })
  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    !value ? null : typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly branchId?: number;

  @ApiPropertyOptional({
    description: 'brand id for multi-tent',
    example: 1,
  })
  @Expose()
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    !value ? null : typeof value === 'string' ? parseInt(value, 10) : value,
  )
  readonly membershipId?: number;

  // -------- Member-only fields --------
  @ApiProperty({ example: 'XXXXXXX', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  readonly memberCode?: string;

  @ApiPropertyOptional({
    description: 'Date of birth (for members only)',
    type: String,
    format: 'date-time',
    example: '1990-01-01T00:00:00.000Z',
  })
  @Expose()
  @IsOptional()
  @IsDateString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? new Date(value).toISOString() : null,
  )
  readonly dateOfBirth?: Date;

  @ApiPropertyOptional({
    description: 'Weight in kg (for members only)',
    type: Number,
    example: 70,
  })
  @Expose()
  @ValidateIf((o: CreateUserWithProfileDto) => o.role === Role.MEMBER)
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : undefined,
  )
  readonly weight?: number;

  @ApiPropertyOptional({
    description: 'Height in cm (for members only)',
    type: Number,
    example: 175,
  })
  @Expose()
  @ValidateIf((o: CreateUserWithProfileDto) => o.role === Role.MEMBER)
  @IsOptional()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : undefined,
  )
  readonly height?: number;

  @ApiPropertyOptional({
    example: Gender,
  })
  @Expose()
  @IsEnum(Gender)
  readonly gender: Gender;

  // -------- Trainer-only fields --------
  @ApiPropertyOptional({
    description: 'Years of experience (for trainers only)',
    type: Number,
    example: 5,
  })
  @Expose()
  @ValidateIf((o: CreateUserWithProfileDto) => o.role === Role.TRAINER)
  @IsOptional()
  @IsInt()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : undefined,
  )
  readonly yearsOfExp?: number;

  @ApiPropertyOptional({
    description: 'Bio (for trainers only)',
    example: 'Experienced personal trainer specializing in weightlifting',
  })
  @Expose()
  @ValidateIf((o: CreateUserWithProfileDto) => o.role === Role.TRAINER)
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  readonly bio?: string;

  @ApiPropertyOptional({
    description: 'Specialties (for trainers only)',
    type: [String],
    example: ['Weightlifting', 'Nutrition', 'Cardio'],
  })
  @Expose()
  @ValidateIf((o: CreateUserWithProfileDto) => o.role === Role.TRAINER)
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? JSON.parse(value) : undefined,
  )
  readonly specialties?: string[];

  @ApiPropertyOptional({
    example: 'XXXX',
  })
  @Expose()
  @IsString()
  readonly responsibility?: string;
  @ApiPropertyOptional({
    example: 'XXXX',
  })
  @Expose()
  @IsNumber()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : 0,
  )
  readonly salary?: number;
}
