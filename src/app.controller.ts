import { Controller, Get, Req } from '@nestjs/common';
import { AppService } from './app.service';
import { Public } from './shared/decorators/public.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

   
  @Public()
  @Get()
  handleWelcome(@Req() req: Request) {
    return this.appService.handleWelcomeService();
  }
}
