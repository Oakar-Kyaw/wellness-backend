import { Injectable, NotFoundException } from '@nestjs/common';
import {
  NotificationDto,
  SaveNotificationTokenDto,
} from './dto/create-push-notification.dto';
import admin from 'firebase-admin';
import { PrismaService } from 'src/shared/prisma/prisma.service';
@Injectable()
export class PushNotificationService {
  constructor(private readonly prisma: PrismaService) {}
  async sendNotification(data: NotificationDto) {
    const { userId, brandId, branchId, role, title, body, icon } = data;
    console.log('data', data);
    const notificationTokenData = await this.prisma.notificationToken.findFirst(
      {
        where: {
          userId,
          ...(branchId && { branchId }),
          ...(brandId && { brandId }),
          ...(role && { role }),
        },
        orderBy: {
          id: 'desc',
        },
      },
    );
    if (!notificationTokenData)
      throw new NotFoundException(`User Id ${userId} doesn't subscribe noti`);
    console.log('notification data: ', notificationTokenData);
    const token = notificationTokenData.token.trim();
    const response = await admin.messaging().send({
      token,
      webpush: {
        // notification: {
        //   title,
        //   body,
        //   icon,
        // },
        headers: {
          TTL: '86400', // 24 hours TTL
        },
      },
      data: {
        title: title,
        body: body,
        icon: icon || '',
      },
    });
    console.log('response', response);
    return { success: true, message: 'Notification sent successfully' };
  }

  async sendNotificationToMultipleTokens(data: NotificationDto) {
    const { brandId, branchId, role, title, body, icon, type } = data;
    const messageToken = await this.prisma.notificationToken.findMany({
      where: {
        ...(brandId && { brandId }),
        ...(branchId && { branchId }),
        ...(role && { role }),
      },
    });

    if (messageToken.length === 0)
      throw new NotFoundException(`Tokens don't exist.`);

    // Remove duplicates
    const tokens: string[] = [
      ...new Set(messageToken.map((data) => data.token)),
    ];
    console.log('unique tokens', tokens);

    const message = {
      data: {
        title,
        body,
        icon,
        type: type || 'general',
      },
      tokens,
    };

    try {
      const response = await admin.messaging().sendEachForMulticast(message);
      console.log('Successfully sent messages:', response);

      // Log specific errors
       // Check for invalid/expired tokens
      for (const [index, resp] of response.responses.entries()) {
        if (!resp.success) {
          const token = tokens[index];
          const errorCode = resp.error?.code;

          console.error(` Token ${token} failed:`, errorCode, "reason: ",resp);

          if (
            errorCode === "messaging/invalid-argument" ||
            errorCode === "messaging/registration-token-not-registered"
          ) {
            // delete invalid or expired token from DB
            await this.prisma.notificationToken.deleteMany({
              where: { token: token.trim() },
            });
            console.log(`🗑️ Removed invalid token: ${token}`);
          }
        }
      }

      return {
        success: true,
        message: `Successfully sent ${response.successCount} messages; ${response.failureCount} failed.`,
      };
    } catch (error) {
      console.log('Error sending messages:', error);
      return { success: false, message: 'Failed to send notifications' };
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
