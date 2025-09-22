import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { AttendanceStatus } from './create-attendance.dto';
import { IUserInfoDto } from '../../users/dto/user-response.dto';
import { IBrandResponse } from 'src/brand/dto/brand-reponse.dto';
import { IBranchResponse } from 'src/branch/dto/branch-response.dto';

// Individual Attendance info DTO
export class IAttendanceInfoDto {
  @ApiProperty({ example: 2 })
  @Expose()
  id: number;

  @ApiProperty({ example: 10 })
  @Expose()
  userId: number;

  @ApiProperty({ example: '2025-08-11T00:00:00.000Z' })
  @Expose()
  date: string;

  @ApiProperty({ example: '08:30:00' })
  @Expose()
  checkIn: string;

  @ApiProperty({ example: '17:00:00' })
  @Expose()
  checkOut: string;

  @ApiProperty({
    example: `${AttendanceStatus.ABSENT} | ${AttendanceStatus.EXCUSED} | ${AttendanceStatus.LATE} | ${AttendanceStatus.PRESENT}`,
  })
  @Expose()
  status: string;

  @ApiProperty({ example: '2025-08-10T09:48:07.460Z' })
  @Expose()
  createdAt: string;

  @ApiProperty({ example: '2025-08-10T10:27:52.427Z' })
  @Expose()
  updatedAt: string;

  @ApiProperty({ example: false })
  @Expose()
  isDeleted: boolean;

  @ApiProperty({ type: () => IUserInfoDto })
  @Expose()
  @Type(() => IUserInfoDto)
  user: IUserInfoDto;

  @ApiProperty({ example: 10 })
  @Expose()
  brandId: number;

  @ApiProperty({ example: 10 })
  @Expose()
  branchId: number;

  @ApiProperty({ type: () => IBrandResponse })
  @Expose()
  @Type(() => IBrandResponse)
  brand: IBrandResponse;

  @ApiProperty({ type: () => IBranchResponse })
  @Expose()
  @Type(() => IBranchResponse)
  branch: IBranchResponse;
}

//expose for other model
export class IAttendanceResponseDto {
  @ApiProperty({ example: 2 })
  @Expose()
  id: number;

  @ApiProperty({ example: 10 })
  @Expose()
  userId: number;

  @ApiProperty({ example: '2025-08-11T00:00:00.000Z' })
  @Expose()
  date: string;

  @ApiProperty({ example: '08:30:00' })
  @Expose()
  checkIn: string;

  @ApiProperty({ example: '17:00:00' })
  @Expose()
  checkOut: string;

  @ApiProperty({
    example: `${AttendanceStatus.ABSENT} | ${AttendanceStatus.EXCUSED} | ${AttendanceStatus.LATE} | ${AttendanceStatus.PRESENT}`,
  })
  @Expose()
  status: string;

  @ApiProperty({ example: false })
  @Expose()
  isDeleted: boolean;
}
// Generic base response
class BaseAttendanceResponseDto<T> {
  @ApiProperty({ example: true })
  @Expose()
  success: boolean;

  @ApiProperty({ example: 'MESSAGE_HERE' })
  @Expose()
  message: string;

  @ApiProperty({ type: () => Object })
  @Expose()
  data: T;
}

// Responses
export class AttendanceListResponseDto extends BaseAttendanceResponseDto<
  IAttendanceInfoDto[]
> {
  @ApiProperty({ example: 'LIST_OF_ATTENDANCES' })
  message: string = 'LIST_OF_ATTENDANCES';

  @ApiProperty({ type: () => [IAttendanceInfoDto] })
  @Type(() => IAttendanceInfoDto)
  declare data: IAttendanceInfoDto[];
}

export class CreateAttendanceResponseDto extends BaseAttendanceResponseDto<IAttendanceInfoDto> {
  @ApiProperty({ example: 'CREATED_ATTENDANCE' })
  message: string = 'CREATED_ATTENDANCE';

  @ApiProperty({ type: () => IAttendanceInfoDto })
  @Type(() => IAttendanceInfoDto)
  declare data: IAttendanceInfoDto;
}

export class AttendanceByIDResponseDto extends BaseAttendanceResponseDto<IAttendanceInfoDto> {
  @ApiProperty({ example: 'ATTENDANCE_BY_ID' })
  message: string = 'ATTENDANCE_BY_ID';

  @ApiProperty({ type: () => IAttendanceInfoDto })
  @Type(() => IAttendanceInfoDto)
  declare data: IAttendanceInfoDto;
}

export class UpdateAttendanceByIDResponseDto extends BaseAttendanceResponseDto<IAttendanceInfoDto> {
  @ApiProperty({ example: 'UPDATED_ATTENDANCE' })
  message: string = 'UPDATED_ATTENDANCE';

  @ApiProperty({ type: () => IAttendanceInfoDto })
  @Type(() => IAttendanceInfoDto)
  declare data: IAttendanceInfoDto;
}

export class DeleteAttendanceByIDResponseDto extends BaseAttendanceResponseDto<IAttendanceInfoDto> {
  @ApiProperty({ example: 'DELETED_ATTENDANCE' })
  message: string = 'DELETED_ATTENDANCE';

  @ApiProperty({ type: () => IAttendanceInfoDto })
  @Type(() => IAttendanceInfoDto)
  declare data: IAttendanceInfoDto;
}
