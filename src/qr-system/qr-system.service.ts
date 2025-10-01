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
    console.log(createQrSystemDto);
    const { userId, brandId } = createQrSystemDto;
    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId, isDeleted: false },
    });
    if (!existingUser)
      throw new NotFoundException(`User with this ${userId} doesn't exist.`);
    const existingBrand = await this.prisma.brand.findUnique({
      where: { id: brandId, isDeleted: false },
    });
    if (!existingBrand)
      throw new NotFoundException(`Brand with this ${userId} doesn't exist.`);
    // const memberships = await this.prisma.membershipAssignment.findFirst({
    //   where: { brandId: brandId, isDeleted: false },
    //   orderBy: { id: 'desc' },
    // });
    // if (!memberships)
    //   throw new NotFoundException(`User doesn't subscribe mebership`);
    // const { durationDays } = memberships;
    // if(durationDays === 0) throw new BadRequestException(
    //   `Your membership expired. Please subscribe again.`,
    // );
    const gymPackage = '';
    // await this.prisma.gymPackage.findFirst({
    //   where: { memberId: userId, brandId: brandId, isDeleted: false },
    //   orderBy: { id: 'desc' },
    // })
    if (gymPackage) {
      const endDate = new Date();
      //gymPackage.endDate as Date;
      const today = new Date();
      if (today > endDate) {
        const diffTime = today.getTime() - endDate.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        throw new BadRequestException(
          `Your membership expired ${diffDays} day(s) ago. Please subscribe again.`,
        );
      }
      const diffTime = endDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // ceil so 0.5 day counts as 1

      return {
        success: true,
        message: `Your membership is still valid. ${diffDays} ${diffDays > 1 ? 'days' : 'day'} remaining.`,
      };
    }
    return {
      success: true,
      message: 'Your membership still valid',
    };
  }
}
