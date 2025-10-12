import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  Query,
  Redirect,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from '../shared/decorators/public.decorator';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import { LoginResponseDto, LogOutResponseDto } from './dto/login-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Public()
  @Post('login')
  @ApiBody({ type: LoginDto })
  @ApiResponse({ type: LoginResponseDto })
  @Serialize(LoginResponseDto)
  login(@Body() data: LoginDto) {
    return this.authService.signIn(data);
  }

  @Post('logout')
  @ApiResponse({ type: LogOutResponseDto })
  @Serialize(LogOutResponseDto)
  loginout(@Headers('Authorization') authorizationHeader: string) {
    return this.authService.signOut(authorizationHeader);
  }

  @Public()
  @Get('refresh')
  @ApiResponse({ type: LoginResponseDto })
  @Serialize(LoginResponseDto)
  refreshToken(@Headers('Authorization') authorizationHeader: string) {
    const token = authorizationHeader.split(' ')[1];
    return this.authService.refreshToken(token);
  }

  @Public()
  @Get('google')
  @Redirect()
  googleAuth(@Query() deviceId?: string): Promise<{ url: string }> {
    return this.authService.googleAuthUrl(deviceId);
  }

  @Public()
  @Get('google/callback')
  async googleCallback(@Query('code') code: string, @Query('deviceId') deviceId?: string) {
    const { userData } = await this.authService.googleAuthClientData(code);
    return this.authService.validateAndLoginGoogleUser(userData, deviceId);
  }
}
