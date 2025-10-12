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
import { endDateCalculation } from 'src/shared/utils/date';
import { TaskQueueService } from 'src/shared/task-queue/task-queue.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService, private readonly taskQueue: TaskQueueService) {}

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
        const brand = await this.prisma.brand.findUnique({
          where: { id: Number(createUserDto.brandId), isDeleted: false },
        });
        if (!brand)
          throw new NotFoundException(
            `Brand ${createUserDto.brandId} do not exist`,
          );
      }

      // ---   Branch Validation ---
      if (createUserDto?.branchId) {
        const branch = await this.prisma.branch.findUnique({
          where: { id: Number(createUserDto.branchId), isDeleted: false },
        });
        if (!branch)
          throw new NotFoundException(
            `Branch ${createUserDto.branchId} do not exist`,
          );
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
        password: hashedPass,
        phone: createUserDto.phone,
        role: createUserDto.role,
        occupation: createUserDto.occupation,
        referralSource: createUserDto.referralSource,
        fitnessGoal: createUserDto.fitnessGoal,
      };

      // Upload file if exists
      if (file) {
        const uploaded = await upload(file);
        userData.photoUrl = uploaded.url;
      }

      // Connect to brand if provided
      if (createUserDto.brandId) {
        userData.brands = {
          create: {
            brandId: Number(createUserDto.brandId),
          },
        };
      }

      // Connect to branch if provided
      if (createUserDto.branchId) {
        userData.branches = {
          create: { branchId: Number(createUserDto.branchId) },
        };
      }

      //check membership id exist or not
      if (createUserDto?.membershipId) {
        const membership = await this.prisma.membership.findUnique({
          where: { id: Number(createUserDto.membershipId), isDeleted: false },
        });
        if (!membership)
          throw new NotFoundException(
            `Membership ${createUserDto.membershipId} do not exist`,
          );
        userData.membership = {
          create: {
            membershipId: membership.id,
            brandId: createUserDto.brandId ?? undefined,
            branchId: createUserDto.branchId ?? undefined,
            price: membership.price ?? 0,
            startDate: new Date(),
            endDate: endDateCalculation(new Date(), membership.durationDays),
          },
        };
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
          saleProfile: true,
          financeProfile: true,
          brands: { include: { brand: true } },
          branches: { include: { branch: true } },
          membership: {
            where: { isDeleted: false },
            include: { branch: true, brand: true, membership: true },
          },
          userPackage: true,
          trainerPackage: true,
          attendance: true,
          session: true,
        },
      });

      //save token
      if (createUserDto.token) {
        if (createUserDto.brandId) {
          // Brand-specific token
          await this.prisma.notificationToken.upsert({
            where: {
              userId_brandId_token: {
                userId: user.id,
                brandId: createUserDto.brandId,
                token: createUserDto.token,
              },
            },
            create: {
              userId: user.id,
              brandId: createUserDto.brandId,
              role: createUserDto.role,
              token: createUserDto.token,
            },
            update: {},
          });
        } else {
          // Token without brand
          await this.prisma.notificationToken.upsert({
            where: {
              userId_token: {
                userId: user.id,
                token: createUserDto.token,
              },
            },
            create: {
              userId: user.id,
              role: createUserDto.role,
              token: createUserDto.token,
            },
            update: {},
          });
        }
     }
     
     //send notification to admin
     console.log("Notification start")
     await this.taskQueue.enqueueTask({
        type: 'user_registered',
        user: user,
      }).catch((err) => {
        console.error('Failed to enqueue notification', err);
      });
      //send notification to admin 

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

  async findAll(query?: {
    role?: string;
    brandId?: number;
    branchId?: number;
    isVerified?: string;
    startDate?: Date,
    endDate?: Date
  }) {
    try {
      const where: Prisma.UserWhereInput = { isDeleted: false };

      if (query?.role) {
        const role = query.role.toUpperCase() as Role;
        where.role = role;
      }

      if (query?.brandId) {
        where.brands = { some: { brandId: Number(query.brandId) } };
      }

      if (query?.branchId) {
        where.branches = { some: { branchId: Number(query.branchId) } };
      }
      //query by isVerified
      if (query?.isVerified) {
        where.isVerified = query.isVerified === 'true';
      }
      //query with date
      if (query?.startDate || query?.endDate) {
        const createdAt: { gte?: Date, lte?: Date } = {};

        if (query.startDate) {
          createdAt.gte = new Date(query.startDate);
        }

        if (query.endDate) {
          const end = new Date(query.endDate);
          end.setHours(23, 59, 59, 999); // include full end day
          createdAt.lte = end;
        }

        where.createdAt = createdAt;
      }
      console.log('where', where);

      const users = await this.prisma.user.findMany({
        where,
        orderBy: { id: 'asc' },
        include: {
          trainerProfile: true,
          memberProfile: true,
          brands: {
            where: {
              ...(query && query.brandId && { brandId: Number(query.brandId) }),
            },
            include: { brand: true },
          },
          branches: {
            where: {
              ...(query &&
                query.branchId && { branchId: Number(query.branchId) }),
            },
            include: { branch: true },
          },
          membership: {
            where: { isDeleted: false },
            include: { branch: true, brand: true, membership: true },
          },
          userPackage: true,
          trainerPackage: true,
          attendance: true,
          session: true,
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
          brands: { include: { brand: true } },
          branches: { include: { branch: true } },
          membership: {
            where: { isDeleted: false },
            include: { branch: true, brand: true, membership: true },
          },
          userPackage: true,
          trainerPackage: true,
          attendance: true,
          session: true,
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
      if (updateUserDto.occupation)
        updatedData.occupation = updateUserDto.occupation;
      if (updateUserDto.referralSource)
        updatedData.referralSource = updateUserDto.referralSource;
      if (updateUserDto.fitnessGoal)
        updatedData.fitnessGoal = updateUserDto.fitnessGoal;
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
      }
      if (updateUserDto.branchId) {
        const branch = await this.prisma.branch.findFirst({
          where: { id: updateUserDto.branchId, isDeleted: false },
        });
        if (!branch)
          throw new NotFoundException(
            `Branch with ${updateUserDto.brandId} not exist`,
          );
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

      // Update user
      const updatedUser = await this.prisma.user.update({
        where: { id },
        data: updatedData,
        include: {
          trainerProfile: true,
          memberProfile: true,
          brands: { include: { brand: true } },
          branches: { include: { branch: true } },
          membership: {
            where: { isDeleted: false },
            include: { branch: true, brand: true, membership: true },
          },
          userPackage: true,
          trainerPackage: true,
          attendance: true,
          session: true,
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
        await prisma.attendance.updateMany({
          where: { userId: id, isDeleted: false },
          data: { isDeleted: true },
        });

        await this.prisma.userBranchAssignment.updateMany({
          where: { userId: id },
          data: { isDeleted: true },
        });

        await this.prisma.userBrandAssignment.updateMany({
          where: { userId: id },
          data: { isDeleted: true },
        });

        await this.prisma.userMembershipAssignment.updateMany({
          where: { userId: id },
          data: { isDeleted: true },
        });

        await this.prisma.userGymPackageAssignment.updateMany({
          where: { memberId: id },
          data: { isDeleted: true },
        });

        await this.prisma.trainerGymPackageAssignment.updateMany({
          where: { trainerId: id },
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

  async confirmUser(id: number, isVerified: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: id, isDeleted: false },
    });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    console.log("boolean: ", isVerified,  Boolean(isVerified))
    const updatedUser = await this.prisma.user.update({
      where: { id: id },
      data: { isVerified: isVerified && isVerified === 'true' ? true : false },
      include: {
        trainerProfile: true,
        memberProfile: true,
        brands: { include: { brand: true } },
        branches: { include: { branch: true } },
        membership: {
          where: { isDeleted: false },
          include: { branch: true, brand: true, membership: true },
        },
        userPackage: true,
        trainerPackage: true,
      },
    });

    isVerified && isVerified === 'true' ?
    await this.taskQueue.enqueueTask({
      type: 'confirmed_registered_user',
      user: user,
    }).catch((err) => {
      console.error('Failed to enqueue notification', err);
    }): await this.taskQueue.enqueueTask({
      type: 'rejected_registered_user',
      user: user,
    }).catch((err) => {
      console.error('Failed to enqueue notification', err);
    })
    
    return {
      success: true as const,
      message: 'USER_CONFIRMED' as const,
      data: updatedUser,
    };
  }

}
