import { Transform, Expose } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
}

export class CreateAttendanceDto {
  @Expose()
  @IsNotEmpty()
  @IsInt()
  @ApiProperty({
    example: 10,
    description: 'The ID of the user associated with this attendance record',
  })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  readonly userId: number;

  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }: { value: string }) => new Date(value).toISOString())
  @ApiProperty({
    example: '2025-08-10T00:00:00.000Z',
    description: 'The date of attendance in ISO 8601 format',
  })
  readonly date: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (value ? value : null))
  @ApiPropertyOptional({
    example: '08:30:00',
    description: 'Check-in time in HH:mm:ss format, nullable',
  })
  readonly checkIn?: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => (value ? value : null))
  @ApiPropertyOptional({
    example: '17:00:00',
    description: 'Check-out time in HH:mm:ss format, nullable',
  })
  readonly checkOut?: string;

  @Expose()
  @IsOptional()
  @IsEnum(AttendanceStatus)
  @ApiPropertyOptional({
    example: `${AttendanceStatus.PRESENT} | ${AttendanceStatus.ABSENT} | ${AttendanceStatus.EXCUSED} | ${AttendanceStatus.LATE}`,
    description: 'Attendance status',
    enum: AttendanceStatus,
  })
  readonly status?: AttendanceStatus;

  @Expose()
  @IsInt()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? Number(value) : value,
  )
  @ApiProperty({
    example: 10,
    description: 'The ID of the brandId associated with this attendance record',
  })
  readonly brandId: number;

  @Expose()
  @IsInt()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return;
    if (typeof value === 'string') return Number(value);
    return value;
  })
  @ApiProperty({
    example: 10,
    description: 'The ID of the branch associated with this attendance record',
  })
  readonly branchId: number;
}
