import { Controller, Post, Body } from '@nestjs/common';
import { PushNotificationService } from './push-notification.service';
import {
  FilterNotificationDto,
  MultipleDeviceNotificationDto,
  SaveNotificationTokenDto,
  TopicNotificationDto,
} from './dto/create-push-notification.dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('api/v1/push-notification')
export class PushNotificationController {
  constructor(
    private readonly pushNotificationService: PushNotificationService,
  ) {}
  @ApiOperation({ summary: 'Send a push notification to a single device' })
  @ApiResponse({ status: 200, description: 'Notification sent successfully' })
  @Post()
  async sendNotification(@Body() body: FilterNotificationDto) {
    return this.pushNotificationService.sendNotification(body);
  }

  @Post('send-multiple-notifications')
  @ApiOperation({ summary: 'Send push notifications to multiple devices' })
  @ApiResponse({ status: 200, description: 'Notifications sent successfully' })
  async sendMultipleNotifications(@Body() body: MultipleDeviceNotificationDto) {
    return this.pushNotificationService.sendNotificationToMultipleTokens({
      tokens: body.tokens,
      title: body.title,
      body: body.body,
      icon: body.icon,
    });
  }

  @Post('send-topic-notification')
  @ApiOperation({ summary: 'Send a push notification to a topic' })
  @ApiResponse({
    status: 200,
    description: 'Topic notification sent successfully',
  })
  async sendTopicNotification(@Body() body: TopicNotificationDto) {
    return this.pushNotificationService.sendTopicNotification({
      topic: body.topic,
      title: body.title,
      body: body.body,
      icon: body.icon,
    });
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
