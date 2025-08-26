import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateUserWithProfileDto } from './dto/create-user.dto';
import { UpdateUserWithProfileDto } from './dto/update-user.dto';
import { hashedPassword } from '../shared/utils/hash';
import { Request } from 'express';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserWithProfileDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashPassword = await hashedPassword(createUserDto.password);

    const userData: Prisma.UserCreateInput = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: hashPassword,
      phone: createUserDto.phone,
      role: createUserDto.role,
      brand: createUserDto?.brandId
        ? { connect: { id: createUserDto.brandId } }
        : undefined,
    };

    if (createUserDto.role.toUpperCase() === 'TRAINER') {
      userData.trainerProfile = {
        create: {
          bio: createUserDto.bio ?? null,
          specialties: createUserDto.specialties ?? [],
          yearsOfExp: createUserDto.yearsOfExp ?? 0,
        },
      };
    } else if (createUserDto.role.toUpperCase() === 'MEMBER') {
      userData.memberProfile = {
        create: {
          memberCode: createUserDto.memberCode ?? null,
          dateOfBirth: createUserDto.dateOfBirth ?? null,
          weight: createUserDto.weight ?? 0.0,
          height: createUserDto.height ?? 0.0,
        },
      };
    }

    const user = await this.prisma.user.create({
      data: userData,
      include: {
        trainerProfile: true,
        memberProfile: true,
        brand: true,
      },
    });

    return {
      success: true as const,
      message: 'CREATED_USER' as const,
      data: user,
    };
  }

  async findAll() {
    const users = await this.prisma.user.findMany({
      where: { isDeleted: false },
      orderBy: { id: 'asc' },
      include: {
        trainerProfile: true,
        brand: true,
        memberProfile: true,
        attendance: { where: { isDeleted: false } },
        gymPackages: true,
        trainerMemberships: true,
        memberships: true,
      },
    });

    return {
      success: true as const,
      message: 'LIST_OF_ALL_USERS' as const,
      data: users,
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id, isDeleted: false },
      include: {
        trainerProfile: true,
        brand: true,
        memberProfile: true,
        gymPackages: true,
        trainerMemberships: true,
        memberships: true,
        attendance: { where: { isDeleted: false } },
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return {
      success: true as const,
      message: 'USER_BY_ID' as const,
      data: user,
    };
  }

  async update(
    id: number,
    updateUserDto: UpdateUserWithProfileDto,
    req: Request & { user?: User },
  ) {
    if (!req.user) {
      throw new UnauthorizedException('User not authenticated');
    }
    // Get logged-in user
    const loginUser = await this.prisma.user.findUnique({
      where: { id: req.user.id },
    });

    if (!loginUser) {
      throw new UnauthorizedException('Invalid user');
    }

    // Only admin or the user itself can update
    if (loginUser.id !== id && loginUser.role !== 'ADMIN') {
      throw new UnauthorizedException("You can't edit other user");
    }

    // Check if the user to update exists
    const userExists = await this.prisma.user.findUnique({
      where: { id },
      include: { trainerProfile: true, memberProfile: true },
    });

    if (!userExists) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Extract fields from DTO
    const {
      name,
      email,
      role,
      phone,
      password,
      bio,
      specialties,
      yearsOfExp,
      dateOfBirth,
      weight,
      height,
      memberCode,
      brandId,
    } = updateUserDto;

    // Build Prisma UserUpdateInput
    const updatedData: Prisma.UserUpdateInput = {};

    // Scalars
    if (name) updatedData.name = name;
    if (email) updatedData.email = email;
    if (role) updatedData.role = role;
    if (phone) updatedData.phone = phone;
    if (password) updatedData.password = await hashedPassword(password);
    if (brandId) {
      const existing = await this.prisma.brand.findFirst({
        where: { id: brandId, isDeleted: false },
      });
      if (!existing)
        throw new NotFoundException(`Brand with ${brandId} not exist`);
      updatedData.brand = { connect: { id: brandId } };
    }
    // Nested: TrainerProfile
    if (role?.toUpperCase() === 'TRAINER') {
      updatedData.trainerProfile = {
        upsert: {
          create: {
            bio: bio ?? null,
            specialties: specialties ?? [],
            yearsOfExp: yearsOfExp ?? 0,
          },
          update: {
            bio: bio ?? null,
            specialties: specialties ?? [],
            yearsOfExp: yearsOfExp ?? 0,
          },
        },
      };
    }

    // Nested: MemberProfile
    if (role?.toUpperCase() === 'MEMBER') {
      updatedData.memberProfile = {
        upsert: {
          create: {
            memberCode: memberCode ?? null,
            dateOfBirth,
            weight,
            height,
          },
          update: {
            memberCode: memberCode ?? null,
            dateOfBirth,
            weight,
            height,
          },
        },
      };
    }

    // Perform the update
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updatedData,
      include: {
        trainerProfile: true,
        memberProfile: true,
        brand: true,
      },
    });

    return {
      success: true as const,
      message: 'UPDATED_USER' as const,
      data: updatedUser,
    };
  }

  async remove(id: number) {
    const userExists = await this.prisma.user.findUnique({ where: { id } });

    if (!userExists) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return this.prisma.$transaction(async (prisma) => {
      await prisma.memberProfile.updateMany({
        where: { userId: id, isDeleted: false },
        data: { isDeleted: true },
      });

      await prisma.trainerProfile.updateMany({
        where: { userId: id, isDeleted: false },
        data: { isDeleted: true },
      });

      await prisma.membershipAssignment.updateMany({
        where: { memberId: id },
        data: { isDeleted: true },
      });

      await prisma.attendance.updateMany({
        where: { userId: id, isDeleted: false },
        data: { isDeleted: true },
      });

      const deletedUser = await prisma.user.update({
        where: { id },
        data: { isDeleted: true },
      });

      return {
        success: true as const,
        message: 'DELETE_USER_BY_ID' as const,
        data: deletedUser,
      };
    });
  }
}
