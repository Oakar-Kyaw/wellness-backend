import { Controller, Post, Body } from '@nestjs/common';
import { PushNotificationService } from './push-notification.service';
import {
  NotificationDto,
  SaveNotificationTokenDto,
} from './dto/create-push-notification.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Public } from 'src/shared/decorators/public.decorator';

@Controller('api/v1')
export class PushNotificationController {
  constructor(
    private readonly pushNotificationService: PushNotificationService,
  ) {}
  @ApiOperation({ summary: 'Send a push notification to a single device' })
  @ApiResponse({ status: 200, description: 'Notification sent successfully' })
  @Post('send-notification')
  async sendNotification(@Body() body: NotificationDto) {
    return this.pushNotificationService.sendNotification(body);
  }

  @Public()
  @Post('send-multiple-notifications')
  @ApiOperation({ summary: 'Send push notifications to multiple devices' })
  @ApiResponse({ status: 200, description: 'Notifications sent successfully' })
  async sendMultipleNotifications(@Body() body: NotificationDto) {
    return this.pushNotificationService.sendNotificationToMultipleTokens(body);
  }

  @Post('token/create')
  @ApiOperation({ summary: 'Save a push notification token.' })
  @ApiResponse({
    status: 200,
    description: 'Topic notification sent successfully',
  })
  async saveNotificationToken(@Body() body: SaveNotificationTokenDto) {
    return this.pushNotificationService.saveNotificationToken(body);
  }
}
