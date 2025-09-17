import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateMembershipAssignmentDto } from './dto/create-membershipassigment.dto';
import { UpdateMembershipassigmentDto } from './dto/update-membershipassigment.dto';
import moment from 'moment-timezone';
import { AuthenticatedRequest } from 'src/gym-packages/gym-packages.service';

@Injectable()
export class MembershipassigmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateMembershipAssignmentDto) {
    // Check if member exists
    const memberExists = await this.prisma.user.findUnique({
      where: { id: createDto.memberId, role: 'MEMBER' },
    });
    if (!memberExists) {
      throw new NotFoundException(
        `Member with ID ${createDto.memberId} not found`,
      );
    }

    // Check if package exists
    const packageExists = await this.prisma.gymPackage.findUnique({
      where: { id: createDto.packageId },
    });
    if (!packageExists) {
      throw new NotFoundException(
        `Gym Package with ID ${createDto.packageId} not found`,
      );
    }

    // Check if trainer exists (if trainerId provided)
    if (createDto.trainerId) {
      const trainerExists = await this.prisma.user.findUnique({
        where: { id: createDto.trainerId, role: 'TRAINER' },
      });
      if (!trainerExists) {
        throw new NotFoundException(
          `Trainer with ID ${createDto.trainerId} not found`,
        );
      }
    }

    // Prevent duplicate active membership assignment for same member and package overlapping dates
    const overlappingAssignment =
      await this.prisma.membershipAssignment.findFirst({
        where: {
          memberId: createDto.memberId,
          packageId: createDto.packageId,
          isDeleted: false,
          startDate: { lte: createDto.endDate },
          endDate: { gte: createDto.startDate },
        },
      });

    if (overlappingAssignment) {
      throw new ConflictException(
        'Membership assignment overlaps with existing assignment',
      );
    }

    const assignment = await this.prisma.membershipAssignment.create({
      data: {
        memberId: createDto.memberId,
        packageId: createDto.packageId,
        brandId: createDto.brandId ?? null,
        startDate: createDto.startDate,
        endDate: createDto.endDate,
        status: createDto.status,
        trainerId: createDto.trainerId || null,
        trainerRate: createDto.trainerRate || null,
      },
      include: {
        member: true,
        trainer: true,
        brand: true,
      },
    });

    return {
      message: 'CREATED_MEMBERSHIP_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(queryData: { brandId?: number }) {
    const { brandId } = queryData;
    const query: { isDeleted: boolean; brandId?: number } = {
      isDeleted: false,
    };
    if (brandId) query.brandId = Number(brandId);
    const assignments = await this.prisma.membershipAssignment.findMany({
      where: query,
      include: {
        member: true,
        package: true,
        trainer: true,
        brand: true,
      },
    });
    return {
      success: true,
      message: 'LIST_OF_MEMBERSHIP_ASSIGNMENTS',
      data: assignments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
      include: {
        member: true,
        package: true,
        trainer: true,
        brand: true,
      },
    });

    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(
        `Membership assignment with ID ${id} not found`,
      );
    }

    return {
      success: true,
      message: 'MEMBERSHIP_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateDto: UpdateMembershipassigmentDto,
    req: AuthenticatedRequest,
  ) {
    //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req.user?.id },
    });
    // console.log("login user", loginuser?.role === "MEMBER")
    if (loginuser?.id != id && loginuser?.role != 'ADMIN')
      throw new UnauthorizedException(
        "You can't edit other member's membership",
      );
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
    });
    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(
        `Membership assignment with ID ${id} not found`,
      );
    }

    const updated = await this.prisma.membershipAssignment.update({
      where: { id },
      data: {
        memberId: updateDto?.memberId,
        packageId: updateDto?.packageId,
        brandId: updateDto?.brandId ?? null,
        startDate: updateDto?.startDate,
        endDate: updateDto?.endDate,
        status: updateDto?.status,
        trainerId: updateDto?.trainerId,
        trainerRate: updateDto?.trainerRate,
        updatedAt: moment()
          .tz('Asia/Yangon')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      },
      include: {
        member: true,
        package: true,
        trainer: true,
        brand: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_MEMBERSHIP_ASSIGNMENT',
      data: updated,
    };
  }

  async remove(id: number) {
    const assignment = await this.prisma.membershipAssignment.findUnique({
      where: { id },
    });

    if (!assignment || assignment.isDeleted) {
      throw new NotFoundException(
        `Membership assignment with ID ${id} not found`,
      );
    }

    const deleted = await this.prisma.membershipAssignment.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      success: true,
      message: 'DELETED_MEMBERSHIP_ASSIGNMENT',
      data: deleted,
    };
  }
}
