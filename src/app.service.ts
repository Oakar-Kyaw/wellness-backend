import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  handleWelcomeService() {
    return {
      message: 'WELCOME_TO_SUPACART_GYM_BACKEND_API',
    };
  }
}
