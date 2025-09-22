import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
  InternalServerErrorException,
} from '@nestjs/common';
import { Prisma, Role, User, MaritalStatus } from '@prisma/client';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateUserWithProfileDto } from './dto/create-user.dto';
import { UpdateUserWithProfileDto } from './dto/update-user.dto';
import { hashedPassword } from '../shared/utils/hash';
import { Request } from 'express';
import upload from 'src/shared/utils/upload';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    createUserDto: CreateUserWithProfileDto,
    file?: Express.Multer.File,
  ) {
    try {
      // Check if email or phone exists
      const conditions: Prisma.UserWhereInput[] = [];
      if (createUserDto.email) conditions.push({ email: createUserDto.email });
      if (createUserDto.phone) conditions.push({ phone: createUserDto.phone });

      const existingUser = await this.prisma.user.findFirst({
        where: conditions.length > 0 ? { OR: conditions } : undefined,
      });

      if (existingUser) {
        throw new ConflictException('Email or Phone already exists');
      }

      const hashedPass = await hashedPassword(createUserDto.password);

      // ---   Brand Validation ---
      if (createUserDto?.brandId) {
        const count = await this.prisma.brand.findUnique({
          where: { id: Number(createUserDto.brandId), isDeleted: false },
        });
        if (!count)
          throw new NotFoundException(
            `Brand ${createUserDto.brandId} do not exist`,
          );
      }
      // --- Branch Validation ---
      const brandIdsToCheck =
        createUserDto.brandList?.map((id) => Number(id)) ?? [];

      if (brandIdsToCheck.length > 0) {
        const count = await this.prisma.brand.count({
          where: { id: { in: brandIdsToCheck }, isDeleted: false },
        });

        if (count !== brandIdsToCheck.length)
          throw new NotFoundException('Some brand(s) do not exist');
      }

      //-- Branch Validation--
      // ---   Branch Validation ---
      if (createUserDto?.branchId) {
        const count = await this.prisma.branch.findUnique({
          where: { id: Number(createUserDto.branchId), isDeleted: false },
        });
        if (!count)
          throw new NotFoundException(
            `Branch ${createUserDto.branchId} do not exist`,
          );
      }
      // --- Branch Validation ---
      const branchIdsToCheck =
        createUserDto.branchList?.map((id) => Number(id)) ?? [];

      if (branchIdsToCheck.length > 0) {
        const count = await this.prisma.branch.count({
          where: { id: { in: branchIdsToCheck }, isDeleted: false },
        });

        if (count !== branchIdsToCheck.length)
          throw new NotFoundException('Some branch(s) do not exist');
      }
      // Prepare user data
      const userData: Prisma.UserCreateInput = {
        name: createUserDto.name,
        email: createUserDto.email,
        gender: createUserDto.gender,
        dateOfBirth: createUserDto.dateOfBirth ?? null,
        address: createUserDto?.address ?? null,
        maritalStatus:
          createUserDto.maritalStatus.toUpperCase() as MaritalStatus,
        identification: createUserDto.identification,
        // age: createUserDto?.age ?? null,
        password: hashedPass,
        phone: createUserDto.phone,
        role: createUserDto.role,
        brand: createUserDto.brandId
          ? { connect: { id: createUserDto.brandId } }
          : undefined,
        branch: createUserDto.branchId
          ? { connect: { id: createUserDto.branchId } }
          : undefined,
      };

      // Upload file if exists
      if (file) {
        const uploaded = await upload(file);
        userData.photoUrl = uploaded.url;
      }

      // Handle profiles by role
      switch (createUserDto.role?.toUpperCase()) {
        case 'TRAINER':
          userData.trainerProfile = {
            create: {
              bio: createUserDto.bio ?? null,
              specialties: createUserDto.specialties ?? [],
              yearsOfExp: createUserDto.yearsOfExp
                ? Number(createUserDto.yearsOfExp)
                : 0,
            },
          };
          break;
        case 'MEMBER':
          delete userData.brand;
          delete userData.branch;
          userData.memberBrandList = createUserDto.brandList?.length
            ? {
                connect: createUserDto.brandList.map((brandId) => ({
                  id: Number(brandId),
                })),
              }
            : undefined;
          userData.memberBranchList = createUserDto.branchList?.length
            ? {
                connect: createUserDto.branchList.map((branchId) => ({
                  id: Number(branchId),
                })),
              }
            : undefined;
          userData.memberProfile = {
            create: {
              memberCode: createUserDto.memberCode ?? null,
              weight: createUserDto.weight ? Number(createUserDto.weight) : 0,
              height: createUserDto.height ? Number(createUserDto.height) : 0,
            },
          };
          break;
        case 'SALE':
          userData.saleProfile = {
            create: {
              salary:
                createUserDto.salary !== undefined
                  ? Number(createUserDto.salary)
                  : 0,
            },
          };
          break;
        case 'FINANCE':
          userData.financeProfile = {
            create: { responsibility: createUserDto.responsibility ?? null },
          };
          break;
        default:
          break;
      }

      const user = await this.prisma.user.create({
        data: userData,
        include: {
          trainerProfile: true,
          memberProfile: true,
          brand: true,
          branch: true,
          memberBranchList: { include: { brand: true } },
          memberBrandList: { include: { branches: true } },
        },
      });

      return {
        success: true as const,
        message: 'CREATED_USER' as const,
        data: user,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to create user';
      throw new InternalServerErrorException(errorMessage);
    }
  }

  async findAll(query?: { role?: string; brand?: number; branch?: number }) {
    try {
      const where: Prisma.UserWhereInput = { isDeleted: false };

      if (query?.role) {
        const role = query.role.toUpperCase() as Role;
        where.role = role;

        if (role === 'MEMBER') {
          if (query.brand)
            where.memberBrandList = { some: { id: Number(query.brand) } };
          if (query.branch)
            where.memberBranchList = { some: { id: Number(query.branch) } };
        } else {
          if (query.brand) where.brandId = Number(query.brand);
          if (query.branch) where.branchId = Number(query.branch);
        }
      }

      const users = await this.prisma.user.findMany({
        where,
        orderBy: { id: 'asc' },
        include: {
          trainerProfile: true,
          memberProfile: true,
          brand: true,
          branch: true,
          attendance: { where: { isDeleted: false } },
          gymPackages: true,
          trainerMemberships: true,
          memberships: true,
          memberBrandList: {
            ...(query?.brand ? { where: { id: Number(query.brand) } } : {}),
            include: { branches: true },
          },
          memberBranchList: {
            ...(query?.branch ? { where: { id: Number(query.branch) } } : {}),
            include: { brand: true },
          },
        },
      });

      return {
        success: true as const,
        message: 'LIST_OF_ALL_USERS' as const,
        data: users,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Failed to fetch users',
      );
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id, isDeleted: false },
        include: {
          trainerProfile: true,
          memberProfile: true,
          brand: true,
          branch: true,
          attendance: { where: { isDeleted: false } },
          gymPackages: true,
          trainerMemberships: true,
          memberships: true,
          memberBrandList: true,
          memberBranchList: true,
        },
      });

      if (!user) throw new NotFoundException(`User with ID ${id} not found`);

      return {
        success: true as const,
        message: 'USER_BY_ID' as const,
        data: user,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to fetch user by ID';
      throw new InternalServerErrorException(errorMessage);
    }
  }

  async update(
    id: number,
    updateUserDto: UpdateUserWithProfileDto,
    req: Request & { user?: User },
    file?: Express.Multer.File,
  ) {
    try {
      if (!req.user) throw new UnauthorizedException('User not authenticated');
      // console.log("updateuser", updateUserDto)
      const authenticatedUser = req.user as User;
      const loginUser = await this.prisma.user.findUnique({
        where: { id: authenticatedUser.id },
      });
      if (!loginUser) throw new UnauthorizedException('Invalid user');
      if (loginUser.id !== id && loginUser.role !== 'ADMIN')
        throw new UnauthorizedException("You can't edit other user");

      const userExists = await this.prisma.user.findUnique({
        where: { id },
        include: {
          trainerProfile: true,
          memberProfile: true,
          saleProfile: true,
          financeProfile: true,
        },
      });
      if (!userExists)
        throw new NotFoundException(`User with ID ${id} not found`);

      // Check email uniqueness
      if (updateUserDto.email) {
        const existingEmail: User | null = await this.prisma.user.findFirst({
          where: { email: updateUserDto.email, NOT: { id } },
        });
        if (existingEmail)
          throw new ConflictException(
            `Email ${updateUserDto.email} is already in use`,
          );
      }
      const updatedData: Prisma.UserUpdateInput = {};

      // Delete old profile if exists
      await this.prisma.$transaction([
        this.prisma.trainerProfile.deleteMany({ where: { userId: id } }),
        this.prisma.memberProfile.deleteMany({ where: { userId: id } }),
        this.prisma.saleProfile.deleteMany({ where: { userId: id } }),
        this.prisma.financeProfile.deleteMany({ where: { userId: id } }),
      ]);

      // Scalars
      if (updateUserDto.name) updatedData.name = updateUserDto.name;
      if (updateUserDto.email) updatedData.email = updateUserDto.email;
      if (updateUserDto.role) updatedData.role = updateUserDto.role;
      if (updateUserDto.phone) updatedData.phone = updateUserDto.phone;
      if (updateUserDto.gender) updatedData.gender = updateUserDto.gender;
      if (updateUserDto?.dateOfBirth)
        updatedData.dateOfBirth = updateUserDto.dateOfBirth;
      if (updateUserDto?.address) updatedData.address = updateUserDto.address;
      if (updateUserDto?.maritalStatus)
        updatedData.maritalStatus =
          updateUserDto.maritalStatus.toUpperCase() as MaritalStatus;
      if (updateUserDto?.identification)
        updatedData.identification = updateUserDto.identification;
      //if (updateUserDto?.age) updatedData.age = updateUserDto?.age ?? null;
      if (updateUserDto.password)
        updatedData.password = await hashedPassword(updateUserDto.password);
      if (updateUserDto.brandId) {
        const brand = await this.prisma.brand.findFirst({
          where: { id: updateUserDto.brandId, isDeleted: false },
        });
        if (!brand)
          throw new NotFoundException(
            `Brand with ${updateUserDto.brandId} not exist`,
          );
        updatedData.brand = { connect: { id: Number(updateUserDto.brandId) } };
      }
      if (updateUserDto.branchId) {
        const branch = await this.prisma.branch.findFirst({
          where: { id: updateUserDto.branchId, isDeleted: false },
        });
        if (!branch)
          throw new NotFoundException(
            `Branch with ${updateUserDto.brandId} not exist`,
          );
        updatedData.branch = {
          connect: { id: Number(updateUserDto.branchId) },
        };
      }
      const specialtiesArray: string[] | undefined =
        typeof updateUserDto.specialties === 'string'
          ? (JSON.parse(updateUserDto.specialties) as string[])
          : updateUserDto.specialties;

      // Nested profiles
      switch (updateUserDto.role?.toUpperCase()) {
        case 'TRAINER':
          updatedData.trainerProfile = {
            upsert: {
              create: {
                bio: updateUserDto.bio ?? null,
                specialties: specialtiesArray ?? [],
                yearsOfExp: updateUserDto.yearsOfExp
                  ? Number(updateUserDto.yearsOfExp)
                  : 0,
              },
              update: {
                bio: updateUserDto.bio ?? null,
                specialties: specialtiesArray ?? [],
                yearsOfExp: updateUserDto.yearsOfExp
                  ? Number(updateUserDto.yearsOfExp)
                  : 0,
              },
            },
          };
          break;
        case 'MEMBER':
          updatedData.memberProfile = {
            upsert: {
              create: {
                memberCode: updateUserDto.memberCode ?? null,
                weight: updateUserDto.weight ? Number(updateUserDto.weight) : 0,
                height: updateUserDto.height ? Number(updateUserDto.height) : 0,
              },
              update: {
                memberCode: updateUserDto.memberCode ?? null,
                weight: updateUserDto.weight ? Number(updateUserDto.weight) : 0,
                height: updateUserDto.height ? Number(updateUserDto.height) : 0,
              },
            },
          };
          break;
        case 'SALE':
          updatedData.saleProfile = {
            upsert: {
              create: {
                salary: updateUserDto.salary ? Number(updateUserDto.salary) : 0,
              },
              update: {
                salary: updateUserDto.salary ? Number(updateUserDto.salary) : 0,
              },
            },
          };
          break;
        case 'FINANCE':
          updatedData.financeProfile = {
            upsert: {
              create: { responsibility: updateUserDto.responsibility ?? null },
              update: { responsibility: updateUserDto.responsibility ?? null },
            },
          };
          break;
        default:
          break;
      }

      if (file) {
        const uploaded = await upload(file);
        updatedData.photoUrl = uploaded.url;
      }

      // If role is MEMBER → brandId and branchId should be null
      if (updatedData.role === 'MEMBER') {
        updatedData.brand = { disconnect: true };
        updatedData.branch = { disconnect: true };
      }
      // Update user
      const updatedUser = await this.prisma.user.update({
        where: { id },
        data: updatedData,
        include: {
          trainerProfile: true,
          memberProfile: true,
          saleProfile: true,
          financeProfile: true,
          brand: true,
          branch: true,
          memberBrandList: true,
          memberBranchList: true,
        },
      });

      return {
        success: true as const,
        message: 'UPDATED_USER' as const,
        data: updatedUser,
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to update user';
      throw new InternalServerErrorException(errorMessage);
    }
  }

  async remove(id: number) {
    try {
      const userExists = await this.prisma.user.findUnique({ where: { id } });
      if (!userExists)
        throw new NotFoundException(`User with ID ${id} not found`);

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
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to delete user';
      throw new InternalServerErrorException(errorMessage);
    }
  }

  async updateBrandAndBranchForMember(
    id: number,
    datas: { brand: string[]; branch: string[] },
  ) {
    try {
      const { brand, branch } = datas;
      const existUser = await this.prisma.user.findUnique({
        where: { id, isDeleted: false },
      });
      if (!existUser)
        throw new NotFoundException(`User Id ${id} doesn't exist.`);

      const brandIdsToCheck: number[] = [
        ...(brand?.map((id: string | number) => Number(id)) ?? []),
      ];

      if (brandIdsToCheck.length > 0) {
        const count = await this.prisma.brand.count({
          where: { id: { in: brandIdsToCheck }, isDeleted: false },
        });

        if (count !== brandIdsToCheck.length) {
          throw new ConflictException('Some brand(s) do not exist');
        }
      }

      const branchIdsToCheck: number[] = [
        ...(branch?.map((id: string | number) => Number(id)) ?? []),
      ];

      if (branchIdsToCheck.length > 0) {
        const count: number = await this.prisma.branch.count({
          where: { id: { in: branchIdsToCheck }, isDeleted: false },
        });
        if (count !== branchIdsToCheck.length)
          throw new ConflictException('Some branch(s) do not exist');
      }

      const user = await this.prisma.user.update({
        where: { id },
        data: {
          memberBranchList: {
            set: [], // clear existing
            ...(branchIdsToCheck.length > 0
              ? {
                  connect: branchIdsToCheck.map((id: number) => ({
                    id: Number(id),
                  })),
                }
              : {}),
          },
          memberBrandList: {
            set: [], // clear existing
            ...(brandIdsToCheck.length > 0
              ? {
                  connect: brandIdsToCheck.map((id: number) => ({
                    id: Number(id),
                  })),
                }
              : {}),
          },
        },
        include: {
          brand: true,
          branch: true,
          memberBranchList: true,
          memberBrandList: true,
        },
      });

      return {
        success: true,
        message: 'UPDATED_BRAND_AND_BRANCH_FOR_MEMBER',
        data: user,
      };
    } catch (error: unknown) {
      const errorMessage: string =
        error instanceof Error
          ? error.message
          : 'Failed to update brand and branch for member';
      throw new InternalServerErrorException(errorMessage);
    }
  }
}
