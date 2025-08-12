import { Transform, Expose } from "class-transformer";
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsEnum,
  IsBoolean,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export enum AttendanceStatus {
  PRESENT = "PRESENT",
  ABSENT = "ABSENT",
  LATE = "LATE",
  EXCUSED = "EXCUSED",
}

export class CreateAttendanceDto {
  @Expose()
  @IsNotEmpty()
  @IsInt()
  @ApiProperty({
    example: 10,
    description: "The ID of the user associated with this attendance record",
  })
  readonly userId: number;

  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }) => new Date(value).toISOString())
  @ApiProperty({
    example: "2025-08-10T00:00:00.000Z",
    description: "The date of attendance in ISO 8601 format",
  })
  readonly date: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }) => (value ? value : null))
  @ApiPropertyOptional({
    example: "08:30:00",
    description: "Check-in time in HH:mm:ss format, nullable",
  })
  readonly checkIn?: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }) => (value ? value : null))
  @ApiPropertyOptional({
    example: "17:00:00",
    description: "Check-out time in HH:mm:ss format, nullable",
  })
  readonly checkOut?: string;

  @Expose()
  @IsOptional()
  @IsEnum(AttendanceStatus)
  @ApiPropertyOptional({
    example: `${AttendanceStatus.PRESENT} | ${AttendanceStatus.ABSENT} | ${AttendanceStatus.EXCUSED} | ${AttendanceStatus.LATE}`,
    description: "Attendance status",
    enum: AttendanceStatus,
  })
  readonly status?: AttendanceStatus;

}
