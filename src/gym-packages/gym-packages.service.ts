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

  async create(createDto: CreateGymPackageDto) {
    // Prevent duplicate active membership assignment for same member and package overlapping dates
    const overlappingGymPackage = await this.prisma.gymPackage.findFirst({
      where: {
        isDeleted: false,
        title: createDto.title.trim(),
        ...(createDto.brandId && { brandId: createDto.brandId }),
      },
    });

    if (overlappingGymPackage) {
      throw new ConflictException(
        'Membership assignment overlaps with existing assignment',
      );
    }

    const gymPackage = await this.prisma.gymPackage.create({
      data: createDto,
      include: {
        brand: true,
        member_package: true,
        trainer_package: true,
      },
    });

    return {
      message: 'CREATED_GYM_PACKAGE',
      data: gymPackage,
    };
  }

  async findAll(queryData: { brandId?: number }) {
    const { brandId } = queryData;
    const query: { isDeleted: boolean; brandId?: number } = {
      isDeleted: false,
      ...(brandId && { brandId: Number(brandId) }),
    };
    //if (brandId) query.brandId = Number(brandId);
    const gymPackages = await this.prisma.gymPackage.findMany({
      where: query,
      include: {
        brand: true,
        member_package: true,
        trainer_package: true,
      },
    });
    return {
      success: true,
      message: 'LIST_OF_GYM_PACKAGE',
      data: gymPackages,
    };
  }

  async findOne(id: number) {
    const gymPackage = await this.prisma.gymPackage.findUnique({
      where: { id: Number(id) },
      include: {
        brand: true,
        member_package: true,
        trainer_package: true,
      },
    });

    if (!gymPackage || gymPackage.isDeleted) {
      throw new NotFoundException(`Gym Package with ID ${id} not found`);
    }

    return {
      success: true,
      message: 'GYMPACKAGE_BY_ID',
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
    if (loginuser?.id != id && loginuser?.role != 'ADMIN')
      throw new UnauthorizedException("You can't edit other member's package");
    const existingPackage = await this.prisma.gymPackage.findUnique({
      where: { id },
    });
    if (!existingPackage || existingPackage.isDeleted)
      throw new NotFoundException(`Gym Package with ID ${id} not found`);

    console.log('update user: ', updateDto);
    const updatedPackage = await this.prisma.gymPackage.update({
      where: { id: Number(id) },
      data: {
        ...updateDto,
        updatedAt: moment()
          .tz('Asia/Yangon')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      },
      include: {
        brand: true,
        member_package: true,
        trainer_package: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_GYM_PACKAGE',
      data: updatedPackage,
    };
  }

  async remove(id: number) {
    const existingGymPackage = await this.prisma.gymPackage.findUnique({
      where: { id },
    });

    if (!existingGymPackage || existingGymPackage.isDeleted) {
      throw new NotFoundException(`Gym Package with ID ${id} not found`);
    }

    const deletedGymPackage = await this.prisma.gymPackage.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      success: true,
      message: 'DELETED_GYM_PACKAGE',
      data: deletedGymPackage,
    };
  }
}
