import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../shared/prisma/prisma.service';
import { CreateMembershipDto } from './dto/create-membership.dto';
import { UpdateMembershipassigmentDto } from './dto/update-membership.dto';
import moment from 'moment-timezone';
import { AuthenticatedRequest } from 'src/gym-packages/gym-packages.service';

@Injectable()
export class MembershipService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateMembershipDto) {
    const existingMembership = await this.prisma.membership.findFirst({
      where: {
        title: createDto.title,
        brandId: createDto.brandId,
      },
    });
    if (existingMembership) {
      throw new ConflictException('Membership with this title already exists');
    }
    const existingBrand = await this.prisma.brand.findUnique({
      where: { id: createDto.brandId },
    });
    if (!existingBrand)
      throw new NotFoundException(
        `Brand with this id ${createDto.brandId} not exist.`,
      );
    console.log('create dto: ', createDto);
    const membership = await this.prisma.membership.create({
      data: createDto,
      include: {
        brand: true,
      },
    });
    return {
      success: true,
      message: 'CREATED_MEMBERSHIP',
      data: membership,
    };
  }

  async findAll(queryData: { brandId?: number }) {
    const { brandId } = queryData;
    const query: { isDeleted: boolean; brandId?: number } = {
      isDeleted: false,
    };
    if (brandId) query.brandId = Number(brandId);
    const existingMembership = await this.prisma.membership.findMany({
      where: query,
      include: {
        brand: true,
      },
    });
    return {
      success: true,
      message: 'LIST_OF_MEMBERSHIP',
      data: existingMembership,
    };
  }

  async findOne(id: number) {
    const existingMembership = await this.prisma.membership.findUnique({
      where: { id },
      include: {
        brand: true,
      },
    });

    if (!existingMembership || existingMembership.isDeleted) {
      throw new NotFoundException(`Membership with ID ${id} not found`);
    }

    return {
      success: true,
      message: 'MEMBERSHIP_BY_ID',
      data: existingMembership,
    };
  }

  async update(
    id: number,
    updateDto: UpdateMembershipassigmentDto,
    req: AuthenticatedRequest,
  ) {
    const loginuser = await this.prisma.user.findUnique({
      where: { id: req.user?.id },
    });

    if (loginuser?.id != id && loginuser?.role != 'ADMIN')
      throw new UnauthorizedException(
        "You can't edit other member's membership",
      );

    const existingMembership = await this.prisma.membership.findUnique({
      where: { id },
    });
    if (!existingMembership || existingMembership.isDeleted) {
      throw new NotFoundException(`Membership with ID ${id} not found`);
    }

    const existingBrand = await this.prisma.brand.findUnique({
      where: { id: Number(updateDto.brandId) },
    });
    if (!existingBrand || existingBrand.isDeleted)
      throw new NotFoundException(
        `Brand with Id ${updateDto.brandId} not found`,
      );

    const updatedMembership = await this.prisma.membership.update({
      where: { id },
      data: {
        ...updateDto,
        updatedAt: moment()
          .tz('Asia/Yangon')
          .format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      },
      include: {
        brand: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_MEMBERSHIP',
      data: updatedMembership,
    };
  }

  async remove(id: number) {
    const existingMembership = await this.prisma.membership.findUnique({
      where: { id },
    });

    if (!existingMembership || existingMembership.isDeleted) {
      throw new NotFoundException(`Membership with ID ${id} not found`);
    }

    const deleted = await this.prisma.membership.update({
      where: { id },
      data: { isDeleted: true },
    });

    return {
      success: true,
      message: 'DELETED_MEMBERSHIP',
      data: deleted,
    };
  }
}
