import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../shared/prisma/prisma.service';
import { comparePassword } from '../shared/utils/hash';
import { User } from '@prisma/client';
import { LoginDto } from './dto/login.dto';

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
    const access_token = await this.jwtService.signAsync({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    return {
      success: true,
      message: 'Login Successful',
      data: user,
      //data: { id: user.id, email: user.email, phone: user.phone },
      access_token,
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
}
