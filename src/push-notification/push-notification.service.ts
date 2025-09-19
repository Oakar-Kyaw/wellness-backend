import { Injectable, NotFoundException } from '@nestjs/common';
import {
  FilterNotificationDto,
  SaveNotificationTokenDto,
  TopicNotificationDto,
} from './dto/create-push-notification.dto';
import admin from 'firebase-admin';
import { PrismaService } from 'src/shared/prisma/prisma.service';
@Injectable()
export class PushNotificationService {
  constructor(private readonly prisma: PrismaService) {}
  async sendNotification(data: FilterNotificationDto) {
    const { userId, brandId, branchId, role, title, body, icon } = data;
    const notificationData = await this.prisma.notificationToken.findFirst({
      where: {
        userId,
        ...(branchId && { branchId }),
        ...(brandId && { brandId }),
        ...(role && { role }),
      },
      orderBy: {
        id: 'desc',
      },
    });
    if (!notificationData)
      throw new NotFoundException(`User Id ${userId} doesn't subscribe noti`);
    console.log('notification data: ', notificationData);
    const token = notificationData.token.trim();
    const response = await admin.messaging().send({
      token,
      webpush: {
        notification: {
          title,
          body,
          icon,
        },
        headers: {
          TTL: '86400', // 24 hours TTL
        },
      },
      data: {
        type: 'membership_expired',
        userId: String(userId),
        brandId: brandId ? String(brandId) : '',
        branchId: branchId ? String(branchId) : '',
      },
    });
    return response;
  }

  async sendNotificationToMultipleTokens(data: FilterNotificationDto) {
    const { brandId, branchId, title, body, icon } = data;
    const messageToken = await this.prisma.notificationToken.findMany({
      where: {
        ...(brandId && { brandId }),
        ...(branchId && { branchId }),
      },
    });
    if (messageToken.length === 0)
      throw new NotFoundException(`Tokens don't exist.`);
    const tokens: string[] = messageToken.map((data) => data.token);
    const message = {
      notification: {
        title,
        body,
        icon,
      },
      tokens,
    };

    try {
      const response = await admin.messaging().sendEachForMulticast(message);
      console.log('Successfully sent messages:', response);
      return {
        success: true,
        message: `Successfully sent ${response.successCount} messages; ${response.failureCount} failed.`,
      };
    } catch (error) {
      console.log('Error sending messages:', error);
      return { success: false, message: 'Failed to send notifications' };
    }
  }

  async sendTopicNotification({
    topic,
    title,
    body,
    icon,
  }: TopicNotificationDto) {
    const message = {
      notification: {
        title,
        body,
        icon,
      },
      topic,
    };

    try {
      const response = await admin.messaging().send(message);
      console.log('Successfully sent message:', response);
      return { success: true, message: 'Topic notification sent successfully' };
    } catch (error) {
      console.log('Error sending message:', error);
      return { success: false, message: 'Failed to send topic notification' };
    }
  }
  async saveNotificationToken(data: SaveNotificationTokenDto) {
    const { userId, brandId, branchId } = data;
    if (branchId) {
      const existingBranch = await this.prisma.branch.findUnique({
        where: { id: branchId, isDeleted: false },
      });
      if (!existingBranch)
        throw new NotFoundException(`Branch Id ${brandId} not found`);
    }
    if (brandId) {
      const existingBrand = await this.prisma.brand.findUnique({
        where: { id: brandId, isDeleted: false },
      });
      if (!existingBrand)
        throw new NotFoundException(`Brand Id ${brandId} not found`);
    }
    if (userId) {
      const existingUser = await this.prisma.user.findUnique({
        where: { id: userId, isDeleted: false },
      });
      if (!existingUser)
        throw new NotFoundException(`User Id ${userId} not found`);
    }
    const token = await this.prisma.notificationToken.create({ data });
    return {
      success: true,
      message: 'Notification token saved successfully',
      data: token,
    };
  }
}
