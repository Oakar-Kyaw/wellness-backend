import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  handleWelcomeService() {
    return {
      message: 'WELCOME_TO_SUPA_GYM_BACKEND_API',
    };
  }
}
