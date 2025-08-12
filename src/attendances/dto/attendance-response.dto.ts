import { ApiProperty } from '@nestjs/swagger';
import { AttendanceStatus } from './create-attendance.dto';

export class UserDto {
  @ApiProperty({ example: 10 })
  id: number;

  @ApiProperty({ example: 'Jane Member' })
  name: string;

  @ApiProperty({ example: '098-765-4321' })
  phone: string;

  @ApiProperty({ example: 'jane.member@example.com' })
  email: string;
}

export class AttendanceDto {
  @ApiProperty({ example: 2 })
  id: number;

  @ApiProperty({ example: 10 })
  userId: number;

  @ApiProperty({ example: '2025-08-11T00:00:00.000Z' })
  date: string;

  @ApiProperty({ example: '08:30:00' })
  checkIn: string;

  @ApiProperty({ example: '17:00:00' })
  checkOut: string;

  @ApiProperty({ example: `${AttendanceStatus.ABSENT} | ${AttendanceStatus.EXCUSED} | ${AttendanceStatus.LATE} | ${AttendanceStatus.PRESENT}` })
  status: string;

  @ApiProperty({ example: '2025-08-10T09:48:07.460Z' })
  createdAt: string;

  @ApiProperty({ example: '2025-08-10T10:27:52.427Z' })
  updatedAt: string;

  @ApiProperty({ example: false })
  isDeleted: boolean;

  @ApiProperty({ type: () => UserDto })
  user: UserDto;
}

export class AttendanceListResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'LIST_OF_ATTENDANCES' })
  message: string;

  @ApiProperty({ type: () => [AttendanceDto] })
  data: AttendanceDto[];
}

export class CreateAttendanceResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'CREATED_ATTENDANCE' })
  message: string;

  @ApiProperty({ type: () => AttendanceDto })
  data: AttendanceDto;
}

export class AttendanceByIDResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ example: 'ATTENDANCE_BY_ID' })
  message: string;

  @ApiProperty({ type: () => AttendanceDto })
  data: AttendanceDto;
}


export class UpdateAttendanceByIDResponseDto extends AttendanceByIDResponseDto {
  @ApiProperty({ example: 'UPDATED_ATTENDANCE' })
  message: string = 'UPDATED_ATTENDANCE';
}

export class DeleteAttendanceByIDResponseDto extends AttendanceByIDResponseDto {
  @ApiProperty({ example: 'DELETED_ATTENDANCE' })
  message: string = 'DELETE_ATTENDANCE';
}

