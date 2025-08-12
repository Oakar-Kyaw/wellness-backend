import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import moment from 'moment-timezone';
import { getUpdateValue } from 'src/shared/utils/checkNull';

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
    console.log("udpd", updateDto , moment().tz("Asia/Yangon").format('YYYY-MM-DDTHH:mm:ss.SSSZ'))
    
    const updated = await this.prisma.attendance.update({
      where: { id },
      data: {
        status: updateDto?.status ? updateDto?.status : exists?.status ? exists?.status : "ABSENT",
        checkIn: getUpdateValue(updateDto?.checkIn, exists.checkIn),
        checkOut: getUpdateValue(updateDto?.checkOut, exists.checkOut),
        updatedAt: moment().tz("Asia/Yangon").format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      },
      include: { user: {
        select: {
          id: true,
          name: true,
          email: true,
          phone: true
        }
      } },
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
