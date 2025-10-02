import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class BrandService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createBrandDto: CreateBrandDto) {
    const existing = await this.prisma.brand.findFirst({
      where: { phone: createBrandDto.phone, name: createBrandDto.name },
    });
    if (existing)
      throw new ConflictException('Brand with this name already exists.');
    const brand = await this.prisma.brand.create({
      data: createBrandDto,
      include: {
        users: true,
        branches: true,
      },
    });
    return {
      success: true,
      message: 'BRAND_CREATED',
      data: brand,
    };
  }

  async findAll() {
    const brands = await this.prisma.brand.findMany({
      include: {
        users: { where: { isDeleted: false }, include: { user: true } },
        branches: { where: { isDeleted: false } },
      },
    });
    return {
      success: true,
      message: 'LIST_ALL_BRAND',
      data: brands,
    };
  }

  async findOne(id: number) {
    const brand = await this.prisma.brand.findUnique({
      where: {
        id: id,
      },
      include: {
        users: { where: { isDeleted: false }, include: { user: true } },
        branches: { where: { isDeleted: false } },
      },
    });
    if (!brand)
      throw new NotFoundException(`Brand with this id ${id} not found`);
    return {
      success: true,
      message: 'BRAND_BY_ID',
      data: brand,
    };
  }

  async update(id: number, updateBrandDto: UpdateBrandDto) {
    const brand = await this.prisma.brand.findUnique({
      where: {
        id: id,
        isDeleted: false,
      },
    });
    if (!brand) throw new NotFoundException(`Brand with this ${id} not exist`);
    const updateBrand = await this.prisma.brand.update({
      where: { id: id },
      data: updateBrandDto,
      include: {
        users: { where: { isDeleted: false }, include: { user: true } },
        branches: true,
      },
    });
    return {
      success: true,
      message: 'UPDATE_BRAND_BY_ID',
      data: updateBrand,
    };
  }

  async remove(id: number) {
    const brand = await this.prisma.brand.findUnique({
      where: {
        id: id,
      },
      include: {
        users: true,
      },
    });
    if (!brand)
      throw new NotFoundException(`Brand with this id ${id} not found`);
    const deletedBrand = await this.prisma.brand.update({
      where: { id: id },
      data: { isDeleted: true },
    });
    return {
      success: true,
      message: 'DELETE_BRAND_BY_ID',
      data: deletedBrand,
    };
  }
}
