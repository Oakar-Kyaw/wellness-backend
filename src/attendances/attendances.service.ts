import {
  ConflictException,
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import moment from 'moment-timezone';
import { getUpdateValue } from '../shared/utils/checkNull';
import { QrSystemService } from 'src/qr-system/qr-system.service';

// Type for Prisma errors
interface PrismaError extends Error {
  code?: string;
  meta?: Record<string, unknown>;
}

@Injectable()
export class AttendancesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly qrService: QrSystemService,
  ) {}

  async create(createDto: CreateAttendanceDto) {
    // try {
    console.log(
      '🚀 Starting attendance creation for user:',
      createDto.userId,
      createDto,
    );

    const existingUsers = await this.prisma.user.findUnique({
      where: {
        id: createDto.userId,
      },
    });

    console.log('👤 User exists check:', existingUsers ? 'Found' : 'Not found');

    if (!existingUsers) {
      throw new NotFoundException(`User with ID ${createDto.userId} not found`);
    }

    const existingBrands = await this.prisma.brand.findUnique({
      where: {
        id: createDto.brandId,
      },
    });

    console.log(
      '👤 Brand exists check:',
      existingBrands ? 'Found' : 'Not found',
    );

    if (!existingBrands) {
      throw new NotFoundException(
        `Brand with ID ${createDto.brandId} not found`,
      );
    }

    if (createDto.branchId) {
      const existingBranches = await this.prisma.branch.findUnique({
        where: {
          id: createDto.branchId,
        },
      });

      console.log(
        '👤 Branch exists check:',
        existingBranches ? 'Found' : 'Not found',
      );

      if (!existingBranches) {
        throw new NotFoundException(
          `Branch with ID ${createDto.branchId} not found`,
        );
      }
    }

    //double check if the user's membership expire or not
    await this.qrService.check({
      userId: createDto.userId,
      brandId: createDto.brandId,
    });

    // Check for duplicate attendance for same user and date
    console.log('🔍 Checking for existing attendance...');
    const existing = await this.prisma.attendance.findFirst({
      where: {
        userId: createDto.userId,
        brandId: createDto.brandId,
        date: createDto.date,
        isDeleted: false,
        ...(createDto.branchId && { branchId: createDto.branchId }),
      },
    });

    console.log(
      '📅 Existing attendance check:',
      existing ? 'Found duplicate' : 'No duplicate',
    );

    if (existing) {
      throw new ConflictException('Attendance already recorded for this date');
    }

    console.log('💾 Creating new attendance record...');
    const attendance = await this.prisma.attendance.create({
      data: {
        userId: createDto.userId,
        date: createDto.date,
        checkIn: createDto.checkIn,
        checkOut: createDto.checkOut,
        status: createDto.status,
        branchId: createDto.branchId ?? null, // optional
        brandId: createDto.brandId ?? null,
      },
      include: { user: true, brand: true, branch: true },
    });

    console.log('✅ Attendance created successfully:', attendance.id);

    return {
      success: true,
      message: 'CREATED_ATTENDANCE',
      data: {
        ...attendance,
        date: attendance.date.toISOString(),
        createdAt: attendance.createdAt.toISOString(),
        updatedAt: attendance.updatedAt.toISOString(),
      },
    };
    // } catch (error) {
    //   const prismaError = error as PrismaError;
    //   console.error('❌ Error in create attendance:', {
    //     message: prismaError.message,
    //     stack: prismaError.stack,
    //     code: prismaError.code,
    //     meta: prismaError.meta,
    //     createDto: createDto,
    //   });

    //   // Re-throw known exceptions
    //   if (
    //     error instanceof NotFoundException ||
    //     error instanceof ConflictException
    //   ) {
    //     throw error;
    //   }

    //   // Handle unknown errors
    //   throw new InternalServerErrorException(
    //     'Failed to create attendance record',
    //   );
    // }
  }

  async findAll(queryData: { brandId?: number; branchId?: number }) {
    try {
      console.log('🔍 Fetching all attendances...', queryData);
      const { brandId, branchId } = queryData;
      const query: { isDeleted: boolean; brandId?: number; branchId?: number } =
        { isDeleted: false };
      if (brandId) query.brandId = Number(brandId);
      if (branchId) query.branchId = Number(branchId);
      const attendances = await this.prisma.attendance.findMany({
        where: query,
        include: { user: true, brand: true, branch: true },
      });

      console.log('✅ Found attendances:', attendances.length);

      return {
        success: true,
        message: 'LIST_OF_ATTENDANCES',
        data: attendances,
      };
    } catch (error) {
      const prismaError = error as PrismaError;
      console.error('❌ Error in findAll attendances:', {
        message: prismaError.message,
        stack: prismaError.stack,
        code: prismaError.code,
        meta: prismaError.meta,
      });

      throw new InternalServerErrorException(
        'Failed to fetch attendance records',
      );
    }
  }

  async findOne(id: number) {
    try {
      console.log('🔍 Fetching attendance by ID:', id);

      const attendance = await this.prisma.attendance.findUnique({
        where: { id },
        include: { user: true, brand: true, branch: true },
      });

      console.log('📝 Attendance found:', attendance ? 'Yes' : 'No');

      if (!attendance || attendance.isDeleted) {
        throw new NotFoundException(`Attendance with ID ${id} not found`);
      }

      console.log('✅ Attendance retrieved successfully');

      return {
        success: true,
        message: 'ATTENDANCE_BY_ID',
        data: attendance,
      };
    } catch (error) {
      const prismaError = error as PrismaError;
      console.error('❌ Error in findOne attendance:', {
        message: prismaError.message,
        stack: prismaError.stack,
        code: prismaError.code,
        meta: prismaError.meta,
        attendanceId: id,
      });

      // Re-throw known exceptions
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Failed to fetch attendance record',
      );
    }
  }

  async update(id: number, updateDto: UpdateAttendanceDto) {
    try {
      console.log('🔄 Starting attendance update for ID:', id);
      console.log('📝 Update data:', updateDto);

      const exists = await this.prisma.attendance.findUnique({
        where: { id },
      });

      console.log('📋 Existing record check:', exists ? 'Found' : 'Not found');

      if (!exists || exists.isDeleted) {
        throw new NotFoundException(`Attendance with ID ${id} not found`);
      }

      const currentTime = moment()
        .tz('Asia/Yangon')
        .format('YYYY-MM-DDTHH:mm:ss.SSSZ');
      console.log('🕐 Current timestamp:', currentTime);
      console.log('📊 Update details:', updateDto, currentTime);

      const updated = await this.prisma.attendance.update({
        where: { id },
        data: {
          status: updateDto?.status
            ? updateDto?.status
            : exists?.status
              ? exists?.status
              : 'ABSENT',
          checkIn: getUpdateValue(updateDto?.checkIn, exists.checkIn),
          checkOut: getUpdateValue(updateDto?.checkOut, exists.checkOut),
          branchId: updateDto.branchId ?? null, // optional
          brandId: updateDto.brandId ?? null,
          updatedAt: currentTime,
        },
        include: { user: true },
      });

      console.log('✅ Attendance updated successfully');

      return {
        success: true,
        message: 'UPDATED_ATTENDANCE',
        data: updated,
      };
    } catch (error) {
      const prismaError = error as PrismaError;
      console.error('❌ Error in update attendance:', {
        message: prismaError.message,
        stack: prismaError.stack,
        code: prismaError.code,
        meta: prismaError.meta,
        attendanceId: id,
        updateDto: updateDto,
      });

      // Re-throw known exceptions
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Failed to update attendance record',
      );
    }
  }

  async remove(id: number) {
    try {
      console.log('🗑️ Starting attendance deletion for ID:', id);

      const exists = await this.prisma.attendance.findUnique({
        where: { id },
      });

      console.log('📋 Record exists check:', exists ? 'Yes' : 'No');

      if (!exists || exists.isDeleted) {
        throw new NotFoundException(`Attendance with ID ${id} not found`);
      }

      console.log('💾 Soft deleting attendance record...');
      const deleted = await this.prisma.attendance.update({
        where: { id },
        data: { isDeleted: true },
      });

      console.log('✅ Attendance deleted successfully');

      return {
        success: true,
        message: 'DELETED_ATTENDANCE',
        data: {
          ...deleted,
          date: deleted.date.toISOString(),
          createdAt: deleted.createdAt.toISOString(),
          updatedAt: deleted.updatedAt.toISOString(),
        },
      };
    } catch (error) {
      const prismaError = error as PrismaError;
      console.error('❌ Error in remove attendance:', {
        message: prismaError.message,
        stack: prismaError.stack,
        code: prismaError.code,
        meta: prismaError.meta,
        attendanceId: id,
      });

      // Re-throw known exceptions
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Failed to delete attendance record',
      );
    }
  }
}
