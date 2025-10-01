import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateQrSystemDto } from './dto/create-qr-system.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class QrSystemService {
  constructor(private readonly prisma: PrismaService) {}

  async check(createQrSystemDto: CreateQrSystemDto) {
    const { userId, brandId, branchId } = createQrSystemDto;

    // 1. Validate user
    const user = await this.prisma.user.findUnique({
      where: { id: userId, isDeleted: false },
    });
    if (!user) {
      throw new NotFoundException(`User with id ${userId} doesn't exist.`);
    }

    // 2. Validate brand
    const brand = await this.prisma.brand.findUnique({
      where: { id: brandId, isDeleted: false },
    });
    if (!brand) {
      throw new NotFoundException(`Brand with id ${brandId} doesn't exist.`);
    }

    // 3. Get latest membership assignment for this user
    const membership = await this.prisma.userMembershipAssignment.findFirst({
      where: {
        isDeleted: false,
        userId,
        ...(branchId && { branchId }),
        ...(brandId && { brandId }),
      },
      orderBy: { id: 'desc' },
    });

    console.log('membership: ', membership);
    if (!membership) {
      throw new NotFoundException(`User does not have any active membership.`);
    }

    // 4. Validate membership dates
    const { startDate, endDate } = membership;
    const today = new Date();

    if (!endDate) {
      throw new BadRequestException(`Membership has no end date configured.`);
    }

    if (today > endDate) {
      const diffTime = today.getTime() - endDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      throw new BadRequestException(
        `Your membership expired ${diffDays} day(s) ago. Please subscribe again.`,
      );
    }

    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return {
      success: true,
      message: `Your membership is still valid. ${diffDays} ${diffDays > 1 ? 'days' : 'day'} remaining.`,
      data: {
        membershipId: membership.id,
        startDate,
        endDate,
      },
    };
  }
}
