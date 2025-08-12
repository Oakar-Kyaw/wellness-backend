import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException
} from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CreateMembershipAssignmentDto } from './dto/create-membershipassigment.dto';
import { UpdateMembershipassigmentDto } from './dto/update-membershipassigment.dto';
import moment from 'moment-timezone';
import { getUpdateValue } from 'src/shared/utils/checkNull';

@Injectable()
export class MembershipassigmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateMembershipAssignmentDto) {
    // Check if member exists
    const memberExists = await this.prisma.user.findUnique({
      where: { id: createDto.memberId, role: "MEMBER" },
    });
    if (!memberExists) {
      throw new NotFoundException(`Member with ID ${createDto.memberId} not found`);
    }

    // Check if package exists
    const packageExists = await this.prisma.gymPackage.findUnique({
      where: { id: createDto.packageId },
    });
    if (!packageExists) {
      throw new NotFoundException(`Gym Package with ID ${createDto.packageId} not found`);
    }

    // Check if trainer exists (if trainerId provided)
    if (createDto.trainerId) {
      const trainerExists = await this.prisma.user.findUnique({
        where: { id: createDto.trainerId, role: "TRAINER" },
      });
      if (!trainerExists) {
        throw new NotFoundException(`Trainer with ID ${createDto.trainerId} not found`);
      }
    }

    // Prevent duplicate active membership assignment for same member and package overlapping dates
    const overlappingAssignment = await this.prisma.membershipAssignment.findFirst({
      where: {
        memberId: createDto.memberId,
        packageId: createDto.packageId,
        isDeleted: false,
        startDate: { lte: createDto.endDate },
        endDate: { gte: createDto.startDate },
      },
    });

    if (overlappingAssignment) {
      throw new ConflictException('Membership assignment overlaps with existing assignment');
    }

    const assignment = await this.prisma.membershipAssignment.create({
      data: {
        memberId: createDto.memberId,
        packageId: createDto.packageId,
        startDate: createDto.startDate,
        endDate: createDto.endDate,
        status: createDto.status,
        trainerId: createDto.trainerId || null,
        trainerRate: createDto.trainerRate || null
      },
      include :{
         member: {
          select: {
            id: true,
            email: true,
            phone: true,
            name: true
          }
         },
         trainer: {
          select: {
            id: true,
            email: true,
            phone: true,
            name: true
          }
         }
      }
    });

    return {
      message: 'CREATED_MEMBERSHIP_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll() {
    const assignments = await this.prisma.membershipAssignment.findMany({
      where: { isDeleted: false },
      include: {
        member: { select: { id: true, name: true, email: true, phone: true } },
        package: { select:  { id: true, title: true, price: true, durationDays: true }},
        trainer: { select: { id: true, name: true, email: true, phone: true } },
      },
    });
    return {
      message: 'LIST_OF_MEMBERSHIP_ASSIGNMENTS',
      data: assignments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
      include: {
        member: { select: { id: true, name: true, email: true, phone: true } },
        package: {  select:  { id: true, title: true, price: true, durationDays: true, isDeleted: true }},
        trainer: { where: { isDeleted: false }, select: { id: true, name: true, email: true, phone: true } },
      },
    });

    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(`Membership assignment with ID ${id} not found`);
    }

    return {
      message: 'MEMBERSHIP_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(id: number, updateDto: UpdateMembershipassigmentDto, req: Request) {
       //console.log("req", req["user"])
      const loginuser = await this.prisma.user.findUnique({
        where: { id: req["user"]["id"] }
      })
     // console.log("login user", loginuser?.role === "MEMBER")
    if(loginuser?.id != id && loginuser?.role != "ADMIN") throw new UnauthorizedException("You can't edit other member's membership")
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
    });
    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(`Membership assignment with ID ${id} not found`);
    }

    const updateData = {
      memberId: updateDto.memberId,
      packageId: updateDto.packageId,
      startDate: updateDto.startDate,
      endDate: updateDto.endDate,
      status: updateDto.status,
      trainerId: getUpdateValue(updateDto?.trainerId , assignment?.trainerId),
      trainerRate: getUpdateValue(updateDto?.trainerRate, assignment?.trainerRate),
      updatedAt: moment().tz("Asia/Yangon").format('YYYY-MM-DDTHH:mm:ss.SSSZ')
    }

    const updated = await this.prisma.membershipAssignment.update({
      where: { id },
      data: updateData,
      include: {
        member: { select: { id: true, name: true, email: true, phone: true } },
        package: true,
        trainer: { select: { id: true, name: true, email: true, phone: true } },
      },
    });

    return {
      message: 'UPDATED_MEMBERSHIP_ASSIGNMENT',
      data: updated,
    };
  }

  async remove(id: number) {
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
    });

    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(`Membership assignment with ID ${id} not found`);
    }

    const deleted = await this.prisma.membershipAssignment.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      message: 'DELETED_MEMBERSHIP_ASSIGNMENT',
      data: deleted,
    };
  }
}
