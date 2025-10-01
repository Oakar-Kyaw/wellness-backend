import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserGymPackageAssignmentDto } from './dto/create-user-gympackage-assignment.dto';
import { UpdateUserGympackageAssignmentDto } from './dto/update-user-gympackage-assignment.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { UserGymPackageAssignment } from '@prisma/client';

@Injectable()
export class UserGympackageAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    createUserGympackageAssignmentDto: CreateUserGymPackageAssignmentDto,
  ) {
    const { memberId, packageId } = createUserGympackageAssignmentDto;

    const existingUser = await this.prisma.user.findUnique({
      where: { id: memberId },
    });

    if (!existingUser)
      throw new NotFoundException(`User with this id ${memberId} not found`);

    const existingGymPackage = await this.prisma.gymPackage.findUnique({
      where: { id: packageId },
    });

    if (!existingGymPackage)
      throw new NotFoundException(
        `Gym Package with this id ${packageId} not found`,
      );

    const assignment = await this.prisma.userGymPackageAssignment.create({
      data: createUserGympackageAssignmentDto,
      include: {
        member: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'CREATED_USER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(query: { memberId?: string; packageId?: string }) {
    const assignments = await this.prisma.userGymPackageAssignment.findMany({
      where: {
        isDeleted: false,
        ...(query && query.memberId && { userId: Number(query.memberId) }),
        ...(query && query.packageId && { packageId: Number(query.packageId) }),
      },
      include: {
        member: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'FETCHED_USER_GYMPACKAGE_ASSIGNMENTS',
      data: assignments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.userGymPackageAssignment.findUnique({
      where: { id },
      include: {
        member: true,
        package: true,
      },
    });

    if (!assignment)
      throw new NotFoundException(
        `UserGymPackageAssignment with this id ${id} not found`,
      );

    return {
      success: true,
      message: 'FETCHED_USER_GYMPACKAGE_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateUserGympackageAssignmentDto: UpdateUserGympackageAssignmentDto,
  ) {
    const existingAssignment =
      await this.prisma.userGymPackageAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment)
      throw new NotFoundException(
        `UserGymPackageAssignment with this id ${id} not found`,
      );

    if (updateUserGympackageAssignmentDto.memberId) {
      const existingUser = await this.prisma.user.findUnique({
        where: { id: updateUserGympackageAssignmentDto.memberId },
      });
      if (!existingUser)
        throw new NotFoundException(
          `User with this id ${updateUserGympackageAssignmentDto.memberId} not found`,
        );
    }

    if (updateUserGympackageAssignmentDto.packageId) {
      const existingGymPackage = await this.prisma.gymPackage.findUnique({
        where: { id: updateUserGympackageAssignmentDto.packageId },
      });
      if (!existingGymPackage)
        throw new NotFoundException(
          `Gym Package with this id ${updateUserGympackageAssignmentDto.packageId} not found`,
        );
    }

    const assignment: UserGymPackageAssignment =
      await this.prisma.userGymPackageAssignment.update({
        where: { id },
        data: updateUserGympackageAssignmentDto,
        include: {
          member: true,
          package: true,
        },
      });

    return {
      success: true,
      message: 'UPDATED_USER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }

  async remove(id: number) {
    const existingAssignment =
      await this.prisma.userGymPackageAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment) {
      throw new NotFoundException(
        `UserGymPackageAssignment with this id ${id} not found`,
      );
    }

    const assignment = await this.prisma.userGymPackageAssignment.update({
      where: { id },
      data: { isDeleted: true },
      include: {
        member: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'DELETED_USER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }
}
