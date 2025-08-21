import { ClassSerializerInterceptor, ConflictException, Injectable, NotFoundException, UnauthorizedException, UseInterceptors } from '@nestjs/common';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateUserWithProfileDto } from './dto/create-user.dto';
import { UpdateUserWithProfileDto } from './dto/update-user.dto';
import { hashedPassword } from '../shared/utils/hash';

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(createUserDto: CreateUserWithProfileDto) {
   
     // Check if email already exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email already exists');
    }

    const hashPassword = await hashedPassword(createUserDto.password);

    const userData: any = {
      name: createUserDto.name,
      email: createUserDto.email,
      password: hashPassword,
      phone: createUserDto.phone,
      role: createUserDto.role,
    };

    if (createUserDto.role.toUpperCase() === 'TRAINER') {
      userData.trainerProfile = {
        create: {
          bio: createUserDto.bio || null,
          specialties: createUserDto.specialties || [],
          yearsOfExp: createUserDto.yearsOfExp || 0,
        },
      };
    } else if (createUserDto.role.toUpperCase() === 'MEMBER') {
      userData.memberProfile = {
        create: {
          memberCode: createUserDto?.memberCode || null,
          dateOfBirth: createUserDto.dateOfBirth || null,
          weight: createUserDto.weight || 0.0,
          height: createUserDto.height || 0.0,
        },
      };
    }

    const user = await this.prisma.user.create({
      data: userData,
      include: {
        trainerProfile: true,
        memberProfile: true,
      },
    });
    return {
      success: true,
      message: "CREATED_USER",
      data: user
   }
  }

 async findAll() {
  const users = await this.prisma.user.findMany({
    where: { isDeleted: false },
    orderBy: {
      id: "asc"
    },
    include: {
      trainerProfile: true,
      memberProfile: true,
      attendance: {
        where: { isDeleted: false }
      },
      gymPackages: true,
      trainerMemberships: true,
      memberships: true
    },
  });
  console.log("datauser", users)
    return {
      success: true,
      message: 'LIST_OF_ALL_USERS',
      data: users,
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id , isDeleted: false },
      include: {
        trainerProfile: true,
        memberProfile: true,
        gymPackages: true,
        trainerMemberships: true,
        memberships: true,
        attendance: {
          where: { isDeleted: false }
      }
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return {
      success: true,
      message: 'USER_BY_ID',
      data: user,
    };
  }

  async update(id: number, updateUserDto: UpdateUserWithProfileDto, req: Request) {
         //console.log("req", req["user"])
        const loginuser = await this.prisma.user.findUnique({
          where: { id: req["user"]["id"] }
        })
       // console.log("login user", loginuser?.role === "MEMBER")
      if(loginuser?.id != id && loginuser?.role != "ADMIN") throw new UnauthorizedException("You can't edit other user")
      
    const userExists = await this.prisma.user.findUnique({
      where: { id },
      include: { trainerProfile: true, memberProfile: true },
    }); 

    if (!userExists) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const updatedData: any = { ...updateUserDto };

    if (updateUserDto.password) {
      updatedData.password = await hashedPassword(updateUserDto.password);
    }

    // Remove nested profile fields from main object to avoid Prisma errors
    delete updatedData.bio;
    delete updatedData.specialties;
    delete updatedData.yearsOfExp;
    delete updatedData.dateOfBirth;
    delete updatedData.weight;
    delete updatedData.height;
    delete updatedData.memberCode;

    if (updateUserDto.role?.toUpperCase() === 'TRAINER') {
      updatedData.trainerProfile = {
        upsert: {
          create: {
            bio: updateUserDto.bio,
            specialties: updateUserDto.specialties || [],
            yearsOfExp: updateUserDto.yearsOfExp,
          },
          update: {
            bio: updateUserDto.bio,
            specialties: updateUserDto.specialties || [],
            yearsOfExp: updateUserDto.yearsOfExp,
          },
        },
      };

      // If previously was member, optionally delete memberProfile or keep it?

    } else if (updateUserDto.role?.toUpperCase() === 'MEMBER') {
      updatedData.memberProfile = {
        upsert: {
          create: {
            memberCode: updateUserDto?.memberCode || null,
            dateOfBirth: updateUserDto.dateOfBirth,
            weight: updateUserDto.weight,
            height: updateUserDto.height
          },
          update: {
            memberCode: updateUserDto?.memberCode || null,
            dateOfBirth: updateUserDto.dateOfBirth,
            weight: updateUserDto.weight,
            height: updateUserDto.height,
          },
        },
      };
    }
    console.log("updating user")
    const updateUser = await this.prisma.user.update({
      where: { id },
      data: updatedData,
      include: {
        trainerProfile: true,
        memberProfile: true,
      },
    });
    return {
      success: true,
      message: "UPDATED_USER",
      data: updateUser 
    }
  }

 async remove(id: number) {
  const userExists = await this.prisma.user.findUnique({
    where: { id },
  });

  if (!userExists) {
    throw new NotFoundException(`User with ID ${id} not found`);
  }

  return this.prisma.$transaction(async (prisma) => {
    // Soft-delete related MemberProfile
    await prisma.memberProfile.updateMany({
      where: { userId: id, isDeleted: false },
      data: { isDeleted: true },
    });

    // Soft-delete related TrainerProfile
    await prisma.trainerProfile.updateMany({
      where: { userId: id, isDeleted: false },
      data: { isDeleted: true },
    });

    // Soft-delete GymPackages created by user
    // await prisma.gymPackage.updateMany({
    //   where: { createdById: id, isDeleted: false },
    //   data: { isDeleted: true },
    // });

    // Soft-delete MembershipAssignments where user is a member
    await prisma.membershipAssignment.updateMany({
      where: { memberId: id },
      data: { isDeleted: true },
    });

    // Soft-delete MembershipAssignments where user is a trainer
    // await prisma.membershipAssignment.updateMany({
    //   where: { trainerId: id, isDeleted: false },
    //   data: { isDeleted: true },
    // });

    //sof-delete for attendances 
    await prisma.attendance.updateMany({
      where: { userId: id, isDeleted: false},
      data: { isDeleted: true }
    })
    // Finally, soft-delete the user itself
    const deletedUser = await prisma.user.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      success: true,
      message: "DELETE_USER_BY_ID",
      data: deletedUser
    };
  });
 }

}
