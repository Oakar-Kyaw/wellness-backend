import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateQrSystemDto } from './dto/create-qr-system.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class QrSystemService {
  constructor(private readonly prisma: PrismaService) {}
  async create(createQrSystemDto: CreateQrSystemDto) {
    console.log(createQrSystemDto);
    const { id, brandId } = createQrSystemDto;
    const existBrand = await this.prisma.brand.findUnique({
      where: { id: brandId, isDeleted: false },
    });
    if (!existBrand)
      throw new NotFoundException(`Brand with this ${id} doesn't exist.`);
    const memberships = await this.prisma.membershipAssignment.findFirst({
      where: { memberId: id, brandId: brandId, isDeleted: false },
      orderBy: { id: 'desc' },
    });
    if (!memberships)
      throw new NotFoundException(`User doesn't subscribe mebership`);
    const { endDate } = memberships;
    const today = new Date();
    if (today > endDate) {
      const diffTime = today.getTime() - endDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      return {
        success: false,
        message: `Your membership expired ${diffDays} day(s) ago. Please subscribe again.`,
      };
    }
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // ceil so 0.5 day counts as 1

    return {
      success: true,
      message: `Your membership is still valid. ${diffDays} ${diffDays > 1 ? 'days' : 'day'} remaining.`,
    };
  }
}
