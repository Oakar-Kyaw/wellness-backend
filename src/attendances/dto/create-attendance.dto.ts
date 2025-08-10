import { Transform, Expose, Type } from "class-transformer";
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsDateString,
  IsEnum,
  IsBoolean,
} from "class-validator";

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
  readonly userId: number;

  @Expose()
  @IsNotEmpty()
  @IsDateString()
  @Transform(({ value }) => new Date(value).toISOString())
  readonly date: string; // normalized ISO date string

  @Expose()
  @IsOptional()
  @Transform(({ value }) => (value ? value : null))
  readonly checkIn?: string;

  @Expose()
  @IsOptional()
  @Transform(({ value }) => (value ? value : null))
  readonly checkOut?: string;

  @Expose()
  @IsOptional()
  @IsEnum(AttendanceStatus)
  readonly status?: AttendanceStatus;

  @Expose()
  @IsOptional()
  @IsBoolean()
  readonly isDeleted?: boolean;
}
