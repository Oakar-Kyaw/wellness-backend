import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateGymPackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';
import moment from 'moment-timezone';

export interface AuthenticatedRequest extends Request {
  user?: { id: number };
}

@Injectable()
export class GympackagesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(req: AuthenticatedRequest, createDto: CreateGymPackageDto) {
    //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req.user?.id },
    });
    // console.log("login user", loginuser?.role === "MEMBER")
    if (loginuser?.role === 'MEMBER')
      throw new UnauthorizedException("You can't create package");
    //check if user who created this package exist or not
    if (createDto?.createdById) {
      const userExists = await this.prisma.user.findUnique({
        where: { id: createDto.createdById },
      });
      if (!userExists)
        throw new NotFoundException(
          `Creator with ID ${createDto.createdById} not found`,
        );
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

    const gymPackage = await this.prisma.gymPackage.create({
      data: {
        title: createDto.title,
        description: createDto.description ?? null,
        price: createDto.price,
        durationDays: createDto.durationDays,
        brandId: createDto.brandId ?? null,
      },
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
            member: true,
            trainer: true,
          },
        },
        createdBy: true,
        brand: true,
      },
    });

    return {
      success: true,
      message: 'CREATED_GYM_PACKAGE',
      data: gymPackage,
    };
  }

  async findAll(queryData: { brandId?: number }) {
    const { brandId } = queryData;
    const query: { isDeleted: boolean; brandId?: number } = {
      isDeleted: false,
    };
    if (brandId) query.brandId = Number(brandId);
    const packages = await this.prisma.gymPackage.findMany({
      where: query,
      orderBy: { id: 'asc' },
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
            member: true,
            trainer: true,
          },
        },
        createdBy: {
          where: { isDeleted: false },
        },
        brand: true,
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
            member: true,
          },
        },
        createdBy: true,
        brand: true,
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

  async update(
    id: number,
    updateDto: UpdateGympackageDto,
    req: AuthenticatedRequest,
  ) {
    //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req.user?.id },
    });
    // console.log("login user", loginuser?.role === "MEMBER")
    if (loginuser?.role === 'MEMBER')
      throw new UnauthorizedException("You can't edit package");
    const existing = await this.prisma.gymPackage.findUnique({ where: { id } });

    if (!existing || existing.isDeleted) {
      throw new NotFoundException(`Gym package with ID ${id} not found`);
    }
    const updated = await this.prisma.gymPackage.update({
      where: { id },
      data: {
        title: updateDto?.title,
        description: updateDto?.description,
        price: updateDto?.price,
        durationDays: updateDto?.durationDays,
        createdById: updateDto?.createdById,
        updatedAt: moment()
          .tz('Asia/Yangon')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
        brandId: updateDto?.brandId,
      },
      include: {
        assignments: {
          where: { isDeleted: false },
          include: {
            member: true,
            trainer: true,
          },
        },
        createdBy: true,
        brand: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_GYM_PACKAGE_ID',
      data: updated,
    };
  }

  async remove(id: number, req: AuthenticatedRequest) {
    //console.log("req", req["user"])
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req.user?.id },
    });
    // console.log("login user", loginuser?.role === "MEMBER")
    if (loginuser?.role === 'MEMBER')
      throw new UnauthorizedException("You can't delete package");
    const existing = await this.prisma.gymPackage.findUnique({ where: { id } });

    if (!existing || existing?.isDeleted) {
      throw new NotFoundException(`Gym package with ID ${id} not found`);
    }

    //soft delete in membership
    await this.prisma.membershipAssignment.updateMany({
      where: { packageId: id },
      data: { isDeleted: true },
    });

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
