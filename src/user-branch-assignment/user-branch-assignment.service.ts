import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserBranchAssignmentDto } from './dto/create-user-branch-assignment.dto';
import { UpdateUserBranchAssignmentDto } from './dto/update-user-branch-assignment.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class UserBranchAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserBranchAssignmentDto: CreateUserBranchAssignmentDto) {
    const { userId, branchId } = createUserBranchAssignmentDto;
    const exisitingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!exisitingUser)
      throw new NotFoundException(`User with this id ${userId} not found`);

    const existingBranch = await this.prisma.branch.findUnique({
      where: { id: branchId },
    });

    if (!existingBranch)
      throw new NotFoundException(`Branch with this id ${branchId} not found`);

    const assignment = await this.prisma.userBranchAssignment.create({
      data: createUserBranchAssignmentDto,
      include: {
        user: true,
        branch: true,
      },
    });
    return {
      success: true,
      message: 'CREATED_USER_BRANCH_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(query: { userId?: string; branchId?: string }) {
    const where: { isDeleted: boolean; userId?: number; branchId?: number } = {
      isDeleted: false,
    };
    if (query && query.userId) where.userId = Number(query.userId);
    if (query && query.branchId) where.branchId = Number(query.branchId);

    const assigments = await this.prisma.userBranchAssignment.findMany({
      where,
      include: {
        user: true,
        branch: true,
      },
    });
    return {
      success: true,
      message: 'FETCHED_USER_BRANCH_ASSIGNMENTS',
      data: assigments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.userBranchAssignment.findUnique({
      where: { id },
      include: {
        user: true,
        branch: true,
      },
    });
    if (!assignment)
      throw new NotFoundException(
        `UserBranchAssignment with this id ${id} not found`,
      );
    return {
      success: true,
      message: 'FETCHED_USER_BRANCH_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateUserBranchAssignmentDto: UpdateUserBranchAssignmentDto,
  ) {
    const existingAssignment =
      await this.prisma.userBranchAssignment.findUnique({ where: { id } });
    if (!existingAssignment)
      throw new NotFoundException(
        `UserBranchAssignment with this id ${id} not found`,
      );

    if (updateUserBranchAssignmentDto.userId) {
      const exisitingUser = await this.prisma.user.findUnique({
        where: { id: updateUserBranchAssignmentDto.userId },
      });
      if (!exisitingUser)
        throw new NotFoundException(
          `User with this id ${updateUserBranchAssignmentDto.userId} not found`,
        );
    }

    if (updateUserBranchAssignmentDto.branchId) {
      const existingBranch = await this.prisma.branch.findUnique({
        where: { id: updateUserBranchAssignmentDto.branchId },
      });
      if (!existingBranch)
        throw new NotFoundException(
          `Branch with this id ${updateUserBranchAssignmentDto.branchId} not found`,
        );
    }

    const assignment = await this.prisma.userBranchAssignment.update({
      where: { id },
      data: updateUserBranchAssignmentDto,
      include: {
        user: true,
        branch: true,
      },
    });
    return {
      success: true,
      message: 'UPDATED_USER_BRANCH_ASSIGNMENT',
      data: assignment,
    };
  }

  async remove(id: number) {
    const existingAssignment =
      await this.prisma.userBranchAssignment.findUnique({ where: { id } });
    if (!existingAssignment)
      throw new NotFoundException(
        `UserBranchAssignment with this id ${id} not found`,
      );

    const assignment = await this.prisma.userBranchAssignment.update({
      where: { id },
      data: { isDeleted: true },
      include: {
        user: true,
        branch: true,
      },
    });

    return {
      success: true,
      message: 'DELETED_USER_BRANCH_ASSIGNMENT',
      data: assignment,
    };
  }
}
