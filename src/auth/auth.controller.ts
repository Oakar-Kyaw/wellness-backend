import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from 'src/shared/decorators/public.decorator';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import { LoginResponseDto } from './dto/login-response.dto';
import { Serialize } from 'src/shared/interceptor/response.interceptor';

@Controller('api/auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @HttpCode(HttpStatus.OK)
    @Public()
    @Post("login") 
    @ApiBody({type: LoginDto})
    @ApiResponse({type: LoginResponseDto})
    @Serialize(LoginResponseDto)
    login(@Body() data: LoginDto) {
        return this.authService.signIn(data)
    }
}
                                                                                                                                        