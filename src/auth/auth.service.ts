import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../shared/prisma/prisma.service';
import { comparePassword } from '../shared/utils/hash';
import { User } from '@prisma/client';
import { LoginDto } from './dto/login.dto';
import envConfig from 'config/envConfig';
import { JwtPayload } from 'src/shared/interface/jwt-payload.interface';

interface PayloadInterface {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}
  async signIn(data: LoginDto) {
    if (!data)
      throw new BadRequestException('Either email or phone must be provided');
    const { email, password, phone } = data;
    if ((!email && !phone) || !password)
      throw new BadRequestException('Either email or phone must be provided');
    const query: { email?: string; phone?: string; isDeleted: boolean } = {
      isDeleted: false,
    };
    if (email) query.email = email;
    if (phone) query.phone = phone;
    const user: User | null = await this.prisma.user.findFirst({
      where: query,
    });
    if (!user) throw new UnauthorizedException();
    const hashPassword: string = user['password'];
    if (!(await comparePassword(password, hashPassword)))
      throw new UnauthorizedException('Password was wrong');

    const payload: PayloadInterface = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    };

    const access_token = await this.jwtService.signAsync(payload);
    const refresh_token = await this.jwtService.signAsync(payload, {
      secret: envConfig().JWT_REFRESH_SECRET,
      expiresIn: '7d',
    });
    return {
      success: true,
      message: 'Login Successful',
      data: user,
      //data: { id: user.id, email: user.email, phone: user.phone },
      access_token,
      refresh_token,
    };
  }

  async signOut(authorizationHeader: string) {
    const token = authorizationHeader.split(' ')[1];
    await this.prisma.blacklistToken.create({
      data: { token: token },
    });
    return {
      success: true,
      message: 'Logout Successfully',
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      console.log('refr', refreshToken);
      const payload: JwtPayload = await this.jwtService.verifyAsync(
        refreshToken,
        {
          secret: envConfig().JWT_REFRESH_SECRET,
        },
      );
      console.log('payload id', payload);
      const user = await this.prisma.user.findUnique({
        where: { id: payload.id },
      });

      if (!user) {
        throw new ForbiddenException('Invalid refresh token');
      }

      // Issue new access token
      const newAccessToken = await this.jwtService.signAsync({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      });

      return {
        success: true,
        message: 'Access Token',
        access_token: newAccessToken,
      };
    } catch (error) {
      console.log('error in refresh token', error);
      throw new ForbiddenException('Invalid or expired refresh token');
    }
  }
}
