import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class BranchService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBranchDto: CreateBranchDto) {
    const { users, attendances, brandId, ...otherData } = createBranchDto;

    console.log('users: ', users);
    console.log('attendances', attendances);
    if (!brandId) {
      throw new NotFoundException('Brand ID is required');
    }

    // check if brand exists
    const existBrand = await this.prisma.brand.findFirst({
      where: { isDeleted: false, id: brandId },
    });

    if (!existBrand) {
      throw new NotFoundException(`Brand ${brandId} isn't found`);
    }

    // check if branch name already exists under this brand
    const existBranch = await this.prisma.branch.findFirst({
      where: {
        isDeleted: false,
        name: createBranchDto.name,
        brandId, // ✅ make sure it's per brand
      },
    });

    if (existBranch) {
      throw new ConflictException(
        `Branch Name ${createBranchDto.name} already exists in this brand`,
      );
    }

    // create new branch
    const createData = await this.prisma.branch.create({
      data: {
        ...otherData,
        brandId,
      },
      include: { users: true, attendances: true, brand: true },
    });

    return {
      success: true,
      message: 'CREATE_BRANCH',
      data: createData,
    };
  }

  async findAll() {
    const data = await this.prisma.branch.findMany({
      where: { isDeleted: false },
      include: { users: true, attendances: true, brand: true },
    });
    return {
      success: true,
      message: 'GET_ALL_BRANCH',
      data: data,
    };
  }

  async findOne(id: number) {
    const data = await this.prisma.branch.findFirst({
      where: { isDeleted: false, id: id },
      include: { users: true, attendances: true, brand: true },
    });
    if (!data) throw new NotFoundException(`Brand with this ${id} not exist`);
    return {
      success: true,
      message: 'GET_BRANCH_BY_ID',
      data: data,
    };
  }

  async update(id: number, updateBranchDto: UpdateBranchDto) {
    const { users, attendances, ...datas } = updateBranchDto;
    console.log('user: ', users, 'attendance: ', attendances);
    const exist = await this.prisma.branch.findFirst({
      where: { isDeleted: false, id: id },
      include: { users: true, attendances: true, brand: true },
    });
    if (!exist) throw new NotFoundException(`Brand with this ${id} not exist`);
    const updateData = await this.prisma.branch.update({
      where: { id: id },
      data: {
        ...datas,
      },
      include: { users: true, attendances: true, brand: true },
    });

    return {
      success: true,
      message: 'UPDATE_BRANCH_BY_ID',
      data: updateData,
    };
  }

  async remove(id: number) {
    const exist = await this.prisma.branch.findFirst({
      where: { isDeleted: false, id: id },
      include: { users: true, attendances: true, brand: true },
    });
    if (!exist) throw new NotFoundException(`Brand with this ${id} not exist`);
    const data = await this.prisma.branch.update({
      where: { id: id },
      data: { isDeleted: true },
      include: { users: true, attendances: true, brand: true },
    });
    return {
      success: true,
      message: 'DELETE_BRANCH_BY_ID',
      data: data,
    };
  }
}
