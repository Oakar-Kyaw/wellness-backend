import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  Request,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/shared/prisma/prisma.service';
import { CreateGymPackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';
import { getUpdateValue } from 'src/shared/utils/checkNull';
import moment from 'moment-timezone';

@Injectable()
export class GympackagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(req: Request,createDto: CreateGymPackageDto) {
    //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req["user"]["id"] }
    })
   // console.log("login user", loginuser?.role === "MEMBER")
    if(loginuser?.role === "MEMBER") throw new UnauthorizedException("You can't create package")
    //check if user who created this package exist or not
    if (createDto.createdById) {
      const userExists = await this.prisma.user.findUnique({
        where: { id: createDto.createdById },
      });
      if (!userExists)
        throw new NotFoundException(`Creator with ID ${createDto.createdById} not found`);
    }
    //check for title
    const existing = await this.prisma.gymPackage.findFirst({
      where: {
        title: createDto.title,
        isDeleted: false,
      },
    });

    if (existing) {
      throw new ConflictException('Gym package with this title already exists');
    }

    const data: any = {
      title: createDto.title,
      description: createDto.description,
      price: createDto.price,
      durationDays: createDto.durationDays,
      createdById: createDto.createdById
    };
   
    const gymPackage = await this.prisma.gymPackage.create({
      data,
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
            member: true,
            trainer: true
          }
        },
        createdBy: true
      },
    });

    return {
      success: true,
      message: 'CREATED_GYM_PACKAGE',
      data: gymPackage,
    };
  }

  async findAll() {
    const packages = await this.prisma.gymPackage.findMany({
      where: { isDeleted: false },
      orderBy: { id: "asc" },
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
            member: true,
            trainer: true
          }
        },
        createdBy: {
          where: {isDeleted: false},
        },
      },
    });

    return {
      success: true,
      message: 'LIST_OF_GYM_PACKAGES',
      data: packages,
    };
  }

  async findOne(id: number) {
    const gymPackage = await this.prisma.gymPackage.findUnique({
      where: { id },
      include: {
        assignments: {
          include: {
            trainer: true,
            member: true
          }
        },
        createdBy: true,
      },
    });

    if (!gymPackage || gymPackage.isDeleted) {
      throw new NotFoundException(`Gym package with ID ${id} not found`);
    }

    return {
      success: true,
      message: 'GYM_PACKAGE_BY_ID',
      data: gymPackage,
    };
  }

  async update(id: number, updateDto: UpdateGympackageDto, req: Request) {
     //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req["user"]["id"] }
    })
   // console.log("login user", loginuser?.role === "MEMBER")
    if(loginuser?.role === "MEMBER") throw new UnauthorizedException("You can't edit package")
    const existing = await this.prisma.gymPackage.findUnique({ where: { id } });

    if (!existing || existing.isDeleted) {
      throw new NotFoundException(`Gym package with ID ${id} not found`);
    }

    const data: any = {
      title: updateDto.title,
      description: updateDto.description,
      price: updateDto.price,
      durationDays: updateDto.durationDays,
      createdById: getUpdateValue(updateDto?.createdById, existing?.createdById),
      updatedAt: moment().tz("Asia/Yangon").format('YYYY-MM-DDTHH:mm:ss.SSSZ')
    };

    

    const updated = await this.prisma.gymPackage.update({
      where: { id },
      data,
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
             member: true,
             trainer: true
          }
        },
        createdBy: true
      },
    });

    return {
      success: true,
      message: 'UPDATED_GYM_PACKAGE_ID',
      data: updated,
    };
  }

  async remove( id: number, req: Request) {
     //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req["user"]["id"] }
    })
   // console.log("login user", loginuser?.role === "MEMBER")
    if(loginuser?.role === "MEMBER") throw new UnauthorizedException("You can't delete package")
    const existing = await this.prisma.gymPackage.findUnique({ where: { id } });

    if (!existing || existing.isDeleted) {
      throw new NotFoundException(`Gym package with ID ${id} not found`);
    }

    //soft delete in membership
    await this.prisma.membershipAssignment.updateMany({
      where: { packageId: id},
      data: { isDeleted: true }
    })

    const deleted = await this.prisma.gymPackage.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      success: true,
      message: 'DELETED_GYM_PACKAGE_BY_ID',
      data: deleted,
    };
  }
}
