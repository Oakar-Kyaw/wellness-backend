import { Module } from '@nestjs/common';
import { PushNotificationService } from './push-notification.service';
import { PushNotificationController } from './push-notification.controller';
import admin from 'firebase-admin';
import envConfig from 'config/envConfig';

@Module({
  controllers: [PushNotificationController],
  providers: [PushNotificationService],
})
export class PushNotificationModule {
  constructor() {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: envConfig().FIREBASE_PROJECT_ID,
        clientEmail: envConfig().FIREBASE_CLIENT_EMAIL,
        privateKey: envConfig().FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
  }
}
