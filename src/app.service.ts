import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  handleWelcomeService() {
     return {
        message: "WELCOME_TO_GYM_BACKEND"
     }
  }
}
