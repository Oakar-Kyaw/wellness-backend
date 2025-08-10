import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class AttendancesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateAttendanceDto) {
    const userExists = await this.prisma.user.findUnique({
      where: {
        id: createDto.userId
      }
    })
    if(!userExists) throw new NotFoundException(`User with ID ${createDto.userId} not found`)
    // Check for duplicate attendance for same user and date
    const existing = await this.prisma.attendance.findFirst({
      where: {
        userId: createDto.userId,
        date: createDto.date,
        isDeleted: false,
      },
    });

    if (existing) {
      throw new ConflictException('Attendance already recorded for this date');
    }

    const attendance = await this.prisma.attendance.create({
      data: {
        userId: createDto.userId,
        date: createDto.date,
        checkIn: createDto.checkIn,
        checkOut: createDto.checkOut,
        status: createDto.status,
      },
      include: { user: {
        select: {
           id: true,
           name: true,
           phone: true,
           email: true
        }
      } },
    });

    return {
      message: 'CREATED_ATTENDANCE',
      data: attendance,
    };
  }

  async findAll() {
    const attendances = await this.prisma.attendance.findMany({
      where: { isDeleted: false },
      include: { user: {
        select: {
           id: true,
           name: true,
           phone: true,
           email: true
        }
      } },
    });

    return {
      message: 'LIST_OF_ATTENDANCES',
      data: attendances,
    };
  }

  async findOne(id: number) {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id },
      include: { user: {
        select: {
           id: true,
           name: true,
           phone: true,
           email: true
        }
      } },
    });

    if (!attendance || attendance.isDeleted) {
      throw new NotFoundException(`Attendance with ID ${id} not found`);
    }

    return {
      message: 'ATTENDANCE_BY_ID',
      data: attendance,
    };
  }

  async update(id: number, updateDto: UpdateAttendanceDto) {
    const exists = await this.prisma.attendance.findUnique({
      where: { id },
    });

    if (!exists || exists.isDeleted) {
      throw new NotFoundException(`Attendance with ID ${id} not found`);
    }

    const updated = await this.prisma.attendance.update({
      where: { id },
      data: { ...updateDto },
      include: { user: true },
    });

    return {
      message: 'UPDATED_ATTENDANCE',
      data: updated,
    };
  }

  async remove(id: number) {
    const exists = await this.prisma.attendance.findUnique({
      where: { id },
    });

    if (!exists || exists.isDeleted) {
      throw new NotFoundException(`Attendance with ID ${id} not found`);
    }
    const deleted = await this.prisma.attendance.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      message: 'DELETED_ATTENDANCE',
      data: deleted,
    };
  }
}
