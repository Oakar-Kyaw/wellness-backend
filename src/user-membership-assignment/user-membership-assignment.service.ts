import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserMembershipAssignmentDto } from './dto/create-user-membership-assignment.dto';
import { UpdateUserMembershipAssignmentDto } from './dto/update-user-membership-assignment.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { endDateCalculation } from 'src/shared/utils/date';

@Injectable()
export class UserMembershipAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    createUserMembershipAssignmentDto: CreateUserMembershipAssignmentDto,
  ) {
    const { userId, membershipId } = createUserMembershipAssignmentDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser)
      throw new NotFoundException(`User with this id ${userId} not found`);

    const existingMembership = await this.prisma.membership.findUnique({
      where: { id: membershipId },
    });

    if (!existingMembership)
      throw new NotFoundException(
        `Membership with this id ${membershipId} not found`,
      );

    if (!createUserMembershipAssignmentDto.endDate)
      createUserMembershipAssignmentDto.endDate = endDateCalculation(
        createUserMembershipAssignmentDto.startDate,
        existingMembership.durationDays,
      );
    console.log(
      'create user membership assignment: ',
      createUserMembershipAssignmentDto,
    );

    const assignment = await this.prisma.userMembershipAssignment.create({
      data: createUserMembershipAssignmentDto,
      include: {
        user: true,
        membership: { include: { brand: true } },
        brand: true,
        branch: true,
      },
    });

    return {
      success: true,
      message: 'CREATED_USER_MEMBERSHIP_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(query: {
    userId?: string;
    membershipId?: string;
    brandId?: string;
    branchId?: string;
  }) {
    const assignments = await this.prisma.userMembershipAssignment.findMany({
      where: {
        isDeleted: false,
        ...(query && query.brandId && { brandId: Number(query.brandId) }),
        ...(query && query.branchId && { branchId: Number(query.branchId) }),
        ...(query && query.userId && { userId: Number(query.userId) }),
        ...(query &&
          query.membershipId && { membershipId: Number(query.membershipId) }),
      },
      include: {
        user: true,
        membership: true,
        brand: true,
        branch: true,
      },
    });

    return {
      success: true,
      message: 'FETCHED_USER_MEMBERSHIP_ASSIGNMENTS',
      data: assignments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.userMembershipAssignment.findUnique({
      where: { id },
      include: {
        user: true,
        membership: true,
        brand: true,
        branch: true,
      },
    });

    if (!assignment)
      throw new NotFoundException(
        `UserMembershipAssignment with this id ${id} not found`,
      );

    return {
      success: true,
      message: 'FETCHED_USER_MEMBERSHIP_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateUserMembershipAssignmentDto: UpdateUserMembershipAssignmentDto,
  ) {
    const existingAssignment =
      await this.prisma.userMembershipAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment)
      throw new NotFoundException(
        `UserMembershipAssignment with this id ${id} not found`,
      );

    if (updateUserMembershipAssignmentDto.userId) {
      const existingUser = await this.prisma.user.findUnique({
        where: { id: updateUserMembershipAssignmentDto.userId },
      });
      if (!existingUser)
        throw new NotFoundException(
          `User with this id ${updateUserMembershipAssignmentDto.userId} not found`,
        );
    }

    if (updateUserMembershipAssignmentDto.membershipId) {
      const existingMembership = await this.prisma.membership.findUnique({
        where: { id: updateUserMembershipAssignmentDto.membershipId },
      });
      if (!existingMembership)
        throw new NotFoundException(
          `Membership with this id ${updateUserMembershipAssignmentDto.membershipId} not found`,
        );
    }

    if (
      !updateUserMembershipAssignmentDto.endDate &&
      updateUserMembershipAssignmentDto.startDate
    ) {
      // ensure we fetch membership, since we need durationDays
      const membership = await this.prisma.membership.findUnique({
        where: {
          id:
            updateUserMembershipAssignmentDto.membershipId ??
            existingAssignment.membershipId,
        },
      });

      if (!membership) {
        throw new NotFoundException(`Membership not found for assignment`);
      }

      updateUserMembershipAssignmentDto.endDate = endDateCalculation(
        updateUserMembershipAssignmentDto.startDate,
        membership.durationDays,
      );
    }

    console.log(
      'create user membership assignment: ',
      updateUserMembershipAssignmentDto,
    );

    const assignment = await this.prisma.userMembershipAssignment.update({
      where: { id },
      data: updateUserMembershipAssignmentDto,
      include: {
        user: true,
        membership: true,
        brand: true,
        branch: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_USER_MEMBERSHIP_ASSIGNMENT',
      data: assignment,
    };
  }

  async remove(id: number) {
    const existingAssignment =
      await this.prisma.userMembershipAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment)
      throw new NotFoundException(
        `UserMembershipAssignment with this id ${id} not found`,
      );

    const assignment = await this.prisma.userMembershipAssignment.update({
      where: { id },
      data: { isDeleted: true },
      include: {
        user: true,
        membership: true,
      },
    });

    return {
      success: true,
      message: 'DELETED_USER_MEMBERSHIP_ASSIGNMENT',
      data: assignment,
    };
  }
}
