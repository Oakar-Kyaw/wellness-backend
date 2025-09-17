import { Exclude, Expose, Type } from 'class-transformer';
import { Role, Gender, MaritalStatus } from '@prisma/client';
import { CreateMembershipAssignmentDto } from '../../membership-assigments/dto/create-membershipassigment.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IAttendanceResponseDto } from '../../attendances/dto/attendance-response.dto';
import { IGymPackageResponse } from '../../gym-packages/dto/gym-package-response.dto';
import { IMembershipAssignmentInfoDto } from '../../membership-assigments/dto/membership-assignment-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { IBranchResponse } from 'src/branch/dto/branch-response.dto';

class MemberProfileResponseDto {
  @ApiProperty({ example: 'XXXXXXX', required: false })
  @Expose()
  readonly memberCode?: string;

  @ApiProperty({ example: '1990-01-01T00:00:00.000Z', required: false })
  @Expose()
  readonly dateOfBirth?: string;

  @ApiProperty({ example: 75, required: false })
  @Expose()
  readonly weight?: number;

  @ApiProperty({ example: 180, required: false })
  @Expose()
  readonly height?: number;
}

class TrainerProfileResponseDto {
  @ApiProperty({ example: 'Fitness trainer bio', required: false })
  @Expose()
  readonly bio?: string;

  @ApiProperty({ example: ['Yoga', 'Pilates'], required: false })
  @Expose()
  readonly specialties?: string[];

  @ApiProperty({ example: 5, required: false })
  @Expose()
  readonly yearsOfExp?: number;
}

class SaleProfileResponseDto {
  @ApiProperty({ example: 'XXXXXXX', required: false })
  @Expose()
  readonly id: number;

  @ApiProperty({ example: '2XXXXXX', required: false })
  @Expose()
  readonly salary?: number;

  @ApiProperty({ example: false, required: false })
  @Expose()
  readonly isDeleted: boolean;

  @ApiProperty({ example: '1', required: false })
  @Expose()
  readonly userId: number;
}

class FinanceProfileResponseDto {
  @ApiProperty({ example: 'XXXXXXX', required: false })
  @Expose()
  readonly id: number;

  @ApiProperty({ example: 'xxxx', required: false })
  @Expose()
  readonly responsibility?: string;

  @ApiProperty({ example: false, required: false })
  @Expose()
  readonly isDeleted: boolean;

  @ApiProperty({ example: '1', required: false })
  @Expose()
  readonly userId: number;
}
// ===== USER ENTITY RESPONSE =====
export class UserResponseDto {
  @ApiProperty({ example: 'uuid-123' })
  @Expose()
  readonly id: string;

  @ApiProperty({ example: 'John Doe' })
  @Expose()
  readonly name: string;

  @ApiProperty({
    description: "User's address",
    example: 'Noxx',
  })
  @Expose()
  readonly address: string;

  // @ApiProperty({
  //   description: 'Age',
  //   type: Number,
  //   example: 20,
  // })
  // @Expose()
  // readonly age?: number;

  @ApiProperty({ example: 'john@example.com' })
  @Expose()
  readonly email: string;

  @ApiProperty({ example: Role.ADMIN, enum: Role })
  @Expose()
  readonly role: Role;

  @ApiProperty({ example: '555-555-5555' })
  @Expose()
  readonly phone: string;

  @ApiProperty({
    description: 'brand id for multi-tent',
    example: 1,
  })
  @Expose()
  readonly brandId?: number;

  @ApiProperty({
    description: 'branch id for multi-tent',
    example: 1,
  })
  @Expose()
  readonly branchId?: number;

  @ApiProperty({
    description: 'brand data for multi-tent',
    example: IBrandResponse,
  })
  @Expose()
  readonly brand?: IBrandResponse;

  @ApiProperty({
    description: 'branch data for multi-tent',
    example: IBranchResponse,
  })
  @Expose()
  readonly branch?: IBranchResponse;

  @ApiProperty({ example: '1990-01-01T00:00:00.000Z', required: false })
  @Expose()
  readonly dateOfBirth?: string;

  @ApiProperty({ example: '3/PKN(N)XXXX', required: false })
  @Expose()
  readonly identification?: string;

  @ApiProperty({
    example: `${MaritalStatus.SINGLE} | ${MaritalStatus.MARRIED}`,
    required: false,
  })
  @Expose()
  readonly maritalStatus?: MaritalStatus;

  @ApiProperty({ example: 75, required: false })
  @Expose()
  readonly weight?: number;

  @ApiProperty({ example: 180, required: false })
  @Expose()
  readonly height?: number;

  @ApiProperty({ example: 'Fitness trainer bio', required: false })
  @Expose()
  readonly bio?: string;

  @ApiProperty({ example: ['Yoga', 'Pilates'], required: false })
  @Expose()
  readonly specialties?: string[];

  @ApiProperty({ example: 5, required: false })
  @Expose()
  readonly yearsOfExp?: number;

  @ApiProperty({ example: false, required: false })
  @Expose()
  readonly isDeleted?: boolean;

  @ApiProperty({ example: 'xxxx', required: false })
  @Expose()
  readonly photoUrl: string;

  @ApiProperty({ example: 'MALE', required: false })
  @Expose()
  readonly gender: Gender;

  @Exclude()
  readonly password: string;

  @ApiProperty({ type: () => MemberProfileResponseDto, required: false })
  @Expose()
  @Type(() => MemberProfileResponseDto)
  readonly memberProfile?: MemberProfileResponseDto;

  @ApiProperty({ type: () => TrainerProfileResponseDto, required: false })
  @Expose()
  @Type(() => TrainerProfileResponseDto)
  readonly trainerProfile?: TrainerProfileResponseDto;

  @ApiProperty({ type: () => [IAttendanceResponseDto], required: false })
  @Expose()
  @Type(() => IAttendanceResponseDto)
  readonly attendance?: IAttendanceResponseDto[];

  @ApiProperty({ type: () => [IGymPackageResponse], required: false })
  @Expose()
  @Type(() => IGymPackageResponse)
  readonly gymPackages?: IGymPackageResponse[];

  @ApiProperty({ type: () => [CreateMembershipAssignmentDto], required: false })
  @Expose()
  @Type(() => IMembershipAssignmentInfoDto)
  readonly memberships?: CreateMembershipAssignmentDto[];

  @ApiProperty({ type: () => [IMembershipAssignmentInfoDto], required: false })
  @Expose()
  @Type(() => IMembershipAssignmentInfoDto)
  readonly trainerMemberships?: IMembershipAssignmentInfoDto[];

  @ApiProperty({ type: () => SaleProfileResponseDto, required: false })
  @Expose()
  @Type(() => SaleProfileResponseDto)
  readonly saleProfile?: SaleProfileResponseDto;

  @ApiProperty({ type: () => SaleProfileResponseDto, required: false })
  @Expose()
  @Type(() => FinanceProfileResponseDto)
  readonly financeProfile?: FinanceProfileResponseDto;

  @ApiProperty({ type: () => [IBrandResponse], required: false })
  @Expose()
  @Type(() => IBrandResponse)
  readonly memberBrandList: IBrandResponse[];

  @ApiProperty({ type: () => [IBranchResponse], required: false })
  @Expose()
  @Type(() => IBranchResponse)
  readonly memberBranchList: IBranchResponse[];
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
