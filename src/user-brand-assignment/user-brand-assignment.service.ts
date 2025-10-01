import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserBrandAssignmentDto } from './dto/create-user-brand-assignment.dto';
import { UpdateUserBrandAssignmentDto } from './dto/update-user-brand-assignment.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class UserBrandAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserBrandAssignmentDto: CreateUserBrandAssignmentDto) {
    const { userId, brandId } = createUserBrandAssignmentDto;
    const exisitingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!exisitingUser)
      throw new NotFoundException(`User with this id ${userId} not found`);

    const existingBrand = await this.prisma.brand.findUnique({
      where: { id: brandId },
    });

    if (!existingBrand)
      throw new NotFoundException(`Brand with this id ${brandId} not found`);

    const assignment = await this.prisma.userBrandAssignment.create({
      data: createUserBrandAssignmentDto,
      include: {
        user: true,
        brand: true,
      },
    });
    return {
      success: true,
      message: 'CREATED_USER_BRAND_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(query: { userId?: string; brandId?: string }) {
    const where: { isDeleted: boolean; userId?: number; brandId?: number } = {
      isDeleted: false,
    };
    if (query && query.userId) where.userId = Number(query.userId);
    if (query && query.brandId) where.brandId = Number(query.brandId);
    const assigments = await this.prisma.userBrandAssignment.findMany({
      where,
      include: {
        user: true,
        brand: true,
      },
    });
    return {
      success: true,
      message: 'FETCHED_USER_BRAND_ASSIGNMENTS',
      data: assigments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.userBrandAssignment.findUnique({
      where: { id },
      include: {
        user: true,
        brand: true,
      },
    });
    if (!assignment)
      throw new NotFoundException(
        `UserBrandAssignment with this id ${id} not found`,
      );
    return {
      success: true,
      message: 'FETCHED_USER_BRAND_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateUserBrandAssignmentDto: UpdateUserBrandAssignmentDto,
  ) {
    const existingAssignment = await this.prisma.userBrandAssignment.findUnique(
      { where: { id } },
    );
    if (!existingAssignment)
      throw new NotFoundException(
        `UserBrandAssignment with this id ${id} not found`,
      );

    if (updateUserBrandAssignmentDto.userId) {
      const exisitingUser = await this.prisma.user.findUnique({
        where: { id: updateUserBrandAssignmentDto.userId },
      });
      if (!exisitingUser)
        throw new NotFoundException(
          `User with this id ${updateUserBrandAssignmentDto.userId} not found`,
        );
    }

    if (updateUserBrandAssignmentDto.brandId) {
      const existingBrand = await this.prisma.brand.findUnique({
        where: { id: updateUserBrandAssignmentDto.brandId },
      });
      if (!existingBrand)
        throw new NotFoundException(
          `Brand with this id ${updateUserBrandAssignmentDto.brandId} not found`,
        );
    }

    const assignment = await this.prisma.userBrandAssignment.update({
      where: { id },
      data: updateUserBrandAssignmentDto,
      include: {
        user: true,
        brand: true,
      },
    });
    return {
      success: true,
      message: 'UPDATED_USER_BRAND_ASSIGNMENT',
      data: assignment,
    };
  }

  async remove(id: number) {
    const existingAssignment = await this.prisma.userBrandAssignment.findUnique(
      { where: { id } },
    );
    if (!existingAssignment)
      throw new NotFoundException(
        `UserBrandAssignment with this id ${id} not found`,
      );

    const assignment = await this.prisma.userBrandAssignment.update({
      where: { id },
      data: { isDeleted: true },
      include: {
        user: true,
        brand: true,
      },
    });

    return {
      success: true,
      message: 'DELETED_USER_BRAND_ASSIGNMENT',
      data: assignment,
    };
  }
}
