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
import { CreateMembershipAssignmentDto } from '../../membership-assigments/dto/create-membershipassigment.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IAttendanceResponseDto } from '../../attendances/dto/attendance-response.dto';
import { IGymPackageResponse } from '../../gym-packages/dto/gym-package-response.dto';
import { IMembershipAssignmentInfoDto } from '../../membership-assigments/dto/membership-assignment-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';

class MemberProfileResponseDto {
  @ApiProperty({ example: 'XXXXXXX', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  readonly memberCode?: string;

  @ApiProperty({ example: '1990-01-01T00:00:00.000Z', required: false })
  @Expose()
  @IsOptional()
  @IsDateString()
  readonly dateOfBirth?: string;

  @ApiProperty({ example: 75, required: false })
  @Expose()
  @IsOptional()
  @IsNumber()
  readonly weight?: number;

  @ApiProperty({ example: 180, required: false })
  @Expose()
  @IsOptional()
  @IsNumber()
  readonly height?: number;
}

class TrainerProfileResponseDto {
  @ApiProperty({ example: 'Fitness trainer bio', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : undefined,
  )
  readonly bio?: string;

  @ApiProperty({ example: ['Yoga', 'Pilates'], required: false })
  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  readonly specialties?: string[];

  @ApiProperty({ example: 5, required: false })
  @Expose()
  @IsOptional()
  @IsInt()
  readonly yearsOfExp?: number;
}

// ===== USER ENTITY RESPONSE =====
export class UserResponseDto {
  @ApiProperty({ example: 'uuid-123' })
  @Expose()
  @IsString()
  readonly id: string;

  @ApiProperty({ example: 'John Doe' })
  @Expose()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : undefined,
  )
  readonly name: string;

  @ApiProperty({ example: 'john@example.com' })
  @Expose()
  @IsEmail()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toLowerCase() : undefined,
  )
  readonly email: string;

  @ApiProperty({ example: Role.ADMIN, enum: Role })
  @Expose()
  @IsEnum(Role)
  readonly role: Role;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : undefined,
  )
  readonly phone: string;

  @ApiProperty({
    description: 'brand id for multi-tent',
    example: 1,
  })
  @Expose()
  readonly brandId?: number;

  @ApiProperty({
    description: 'brand data for multi-tent',
    example: IBrandResponse,
  })
  @Expose()
  readonly brand?: IBrandResponse;

  @ApiProperty({ example: '1990-01-01T00:00:00.000Z', required: false })
  @Expose()
  @IsOptional()
  @IsDateString()
  readonly dateOfBirth?: string;

  @ApiProperty({ example: 75, required: false })
  @Expose()
  @IsOptional()
  @IsNumber()
  readonly weight?: number;

  @ApiProperty({ example: 180, required: false })
  @Expose()
  @IsOptional()
  @IsNumber()
  readonly height?: number;

  @ApiProperty({ example: 'Fitness trainer bio', required: false })
  @Expose()
  @IsOptional()
  @IsString()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : undefined,
  )
  readonly bio?: string;

  @ApiProperty({ example: ['Yoga', 'Pilates'], required: false })
  @Expose()
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  readonly specialties?: string[];

  @ApiProperty({ example: 5, required: false })
  @Expose()
  @IsOptional()
  @IsInt()
  readonly yearsOfExp?: number;

  @ApiProperty({ example: false, required: false })
  @Expose()
  @IsOptional()
  @IsBoolean()
  readonly isDeleted?: boolean;

  @Exclude()
  readonly password: string;

  @ApiProperty({ type: () => MemberProfileResponseDto, required: false })
  @Expose()
  @IsOptional()
  readonly memberProfile?: MemberProfileResponseDto;

  @ApiProperty({ type: () => TrainerProfileResponseDto, required: false })
  @Expose()
  @IsOptional()
  readonly trainerProfile?: TrainerProfileResponseDto;

  @ApiProperty({ type: () => [IAttendanceResponseDto], required: false })
  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IAttendanceResponseDto)
  readonly attendance?: IAttendanceResponseDto[];

  @ApiProperty({ type: () => [IGymPackageResponse], required: false })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IGymPackageResponse)
  readonly gymPackages?: IGymPackageResponse[];

  @ApiProperty({ type: () => [CreateMembershipAssignmentDto], required: false })
  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateMembershipAssignmentDto)
  readonly memberships?: CreateMembershipAssignmentDto[];

  @ApiProperty({ type: () => [IMembershipAssignmentInfoDto], required: false })
  @Expose()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => IMembershipAssignmentInfoDto)
  readonly trainerMemberships?: IMembershipAssignmentInfoDto[];
}

// ===== BASE RESPONSE WRAPPER =====
export class BaseUserResponseDto<T> {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'Some message' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => Object })
  @Expose()
  data: T;
}

// ===== LIST RESPONSE =====
export class UserListResponseDto extends BaseUserResponseDto<
  UserResponseDto[]
> {
  @ApiProperty({ example: 'LIST_OF_USERS' })
  @Expose()
  message: string = 'LIST_OF_USERS';

  @ApiProperty({ type: () => [UserResponseDto] })
  @Expose()
  @Type(() => UserResponseDto)
  declare data: UserResponseDto[];
}

// ===== SINGLE RESPONSE =====
export class UserByIdResponseDto extends BaseUserResponseDto<UserResponseDto> {
  @ApiProperty({ example: 'USER_BY_ID' })
  @Expose()
  message: string = 'USER_BY_ID';

  @ApiProperty({ type: () => UserResponseDto })
  @Expose()
  declare data: UserResponseDto;
}

// ===== CREATED RESPONSE =====
export class CreatedUserResponseDto extends BaseUserResponseDto<UserResponseDto> {
  @ApiProperty({ example: 'CREATED_USER' })
  @Expose()
  message: string = 'CREATED_USER';

  @ApiProperty({ type: () => UserResponseDto })
  @Expose()
  declare data: UserResponseDto;
}

// ===== UPDATED RESPONSE =====
export class UpdatedUserResponseDto extends BaseUserResponseDto<UserResponseDto> {
  @ApiProperty({ example: 'UPDATED_USER' })
  @Expose()
  message: string = 'UPDATED_USER';

  @ApiProperty({ type: () => UserResponseDto })
  @Expose()
  declare data: UserResponseDto;
}

// ===== DELETED RESPONSE =====
export class DeletedUserResponseDto extends BaseUserResponseDto<UserResponseDto> {
  @ApiProperty({ example: 'DELETED_USER' })
  @Expose()
  message: string = 'DELETED_USER';

  @ApiProperty({ type: () => UserResponseDto })
  @Expose()
  declare data: UserResponseDto;
}

// ===== Expose User Data =====
export class IUserInfoDto {
  @ApiProperty({ example: 4 })
  @Expose()
  id: number;

  @ApiProperty({ example: 'admin@gmail.com' })
  @Expose()
  email: string;

  @ApiProperty({ example: 'Admin' })
  @Expose()
  name: string;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  phone: string;

  @ApiProperty({ example: 'ADMIN', nullable: true })
  @Expose()
  role?: string;
}
