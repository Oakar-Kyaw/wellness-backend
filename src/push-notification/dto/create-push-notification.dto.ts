import { ApiProperty, ApiPropertyOptional, PickType } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { Expose, Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsOptional } from 'class-validator';

export class FilterNotificationDto {
  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  title: string;

  @ApiProperty({
    type: String,
    description: 'Notification Body',
  })
  body: string;

  @ApiPropertyOptional({
    type: String,
    description: 'Notification Icon / Logo',
  })
  icon: string;

  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  @IsEnum(Role)
  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  role: Role;

  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return null;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  userId?: number;

  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return null;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  brandId?: number;

  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return null;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  branchId?: number;
}

export class NotificationDto {
  @ApiProperty({
    type: String,
    description: 'Client device token',
  })
  token: string;

  @ApiProperty({
    type: String,
    description: 'Notification Title',
  })
  title: string;

  @ApiProperty({
    type: String,
    description: 'Notification Body',
  })
  body: string;

  @ApiPropertyOptional({
    type: String,
    description: 'Notification Icon / Logo',
  })
  icon: string;
}

export class MultipleDeviceNotificationDto extends PickType(NotificationDto, [
  'title',
  'body',
  'icon',
]) {
  @ApiProperty({
    type: String,
    description: 'Clients device token',
  })
  tokens: string[];
}

export class TopicNotificationDto extends PickType(NotificationDto, [
  'title',
  'body',
  'icon',
]) {
  @ApiProperty({
    type: String,
    description: 'Subscription topic to send to',
  })
  topic: string;
}

export class SaveNotificationTokenDto {
  @ApiProperty({
    type: String,
    description: 'Client device token',
  })
  @Expose()
  @IsNotEmpty()
  token: string;

  @ApiPropertyOptional({
    type: Number,
    description: 'Brand ID',
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return undefined;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  userId: number;

  @ApiPropertyOptional({
    type: Number,
    description: 'Brand ID',
    example: 1,
  })
  @Expose()
  @IsOptional()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return null;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  brandId?: number;

  @ApiPropertyOptional({
    type: Number,
    description: 'Branch ID',
    example: 1,
  })
  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: { value: unknown }) => {
    if (!value) return null;
    if (typeof value === 'string') return parseInt(value, 10);
    return value;
  })
  branchId?: number;

  @ApiPropertyOptional({
    type: Number,
    description: 'Role',
    example: `${Role.SUPERADMIN} | ${Role.ADMIN} | ${Role.TRAINER} | ${Role.FINANCE} | ${Role.MEMBER}`,
  })
  @Expose()
  @IsNotEmpty()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.toUpperCase() : value,
  )
  role: Role;
}
