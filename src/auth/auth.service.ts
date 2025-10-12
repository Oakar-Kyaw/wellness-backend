import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../shared/prisma/prisma.service';
import { comparePassword } from '../shared/utils/hash';
import { LoginDto } from './dto/login.dto';
import envConfig from 'config/envConfig';
import { JwtPayload } from 'src/shared/interface/jwt-payload.interface';
import { google } from 'googleapis';
import { OAuth2Client } from 'google-auth-library';
import { TaskQueueService } from 'src/shared/task-queue/task-queue.service';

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
    private readonly taskQueue: TaskQueueService
  ) {}

  async signIn(data: LoginDto) {
    try {
      console.log('🔐 Starting login process');
      console.log('📝 Login data received:', {
        email: data?.email,
        phone: data?.phone,
        hasPassword: !!data?.password,
      });

      if (!data) {
        throw new BadRequestException('Either email or phone must be provided');
      }

      const { email, password, phone } = data;

      if ((!email && !phone) || !password) {
        throw new BadRequestException('Either email or phone must be provided');
      }

      const query: { email?: string; phone?: string; isDeleted: boolean } = {
        isDeleted: false,
      };

      if (email) query.email = email;
      if (phone) query.phone = phone;

      console.log('🔍 Searching for user with query:', query);

      const existingUser = await this.prisma.user.findFirst({
        where: query,
        include: {
          branches: { include: { branch: true } },
          brands: { include: { brand: true } },
        },
      });

      console.log(
        '👤 User found:',
        existingUser ? `Yes (ID: ${existingUser.id} )` : 'No',
      );

      console.log('usre', existingUser);

      if (!existingUser) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Type-safe password access
      const hashPassword: string | null = existingUser.password;

      if (!hashPassword) {
        throw new UnauthorizedException('User has no password set');
      }

      console.log('🔒 Comparing passwords...');
      const passwordMatch = await comparePassword(password, hashPassword);
      console.log('🔑 Password match:', passwordMatch ? 'Yes' : 'No');

      if (!passwordMatch) {
        throw new UnauthorizedException('Password was wrong');
      }

      const payload: PayloadInterface = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
      };

      console.log('🎫 Generating tokens for user:', existingUser.id);
      const access_token = await this.jwtService.signAsync(payload);
      const refresh_token = await this.jwtService.signAsync(payload, {
        secret: envConfig().JWT_REFRESH_SECRET,
        expiresIn: '7d',
      });

      console.log('✅ Login successful for user:', existingUser.id);
      
      const user = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
        role: existingUser.role,
        isVerified: existingUser.isVerified,
        //except member
        brandId:
          existingUser.role != 'MEMBER' && existingUser.brands.length
            ? existingUser.brands[0].brandId
            : null,
        branchId:
          existingUser.role != 'MEMBER' && existingUser.branches.length
            ? existingUser.branches[0].branchId
            : null,
        memberBrands: existingUser.brands,
        memberBranches: existingUser.branches,
      };
      // Save notification token safely
        if (data.token) {
          const userBrands = existingUser?.brands ?? [];

          if (userBrands.length > 0) {
            for (const brand of userBrands) {
              await this.prisma.notificationToken.upsert({
                where: {
                  userId_brandId_token: {
                    userId: existingUser.id,
                    brandId: brand.brandId,
                    token: data.token,
                  },
                },
                create: {
                  userId: existingUser.id,
                  brandId: brand.brandId,
                  role: existingUser.role,
                  token: data.token,
                },
                update: {}, // nothing to update if exists
              });
            }
          } else {
            // token without brand
            await this.prisma.notificationToken.upsert({
              where: {
                userId_token: {
                  userId: existingUser.id,
                  token: data.token,
                },
              },
              create: {
                userId: existingUser.id,
                role: existingUser.role,
                token: data.token,
              },
              update: {},
            });
          }
        }
        
      return {
        success: true,
        message: 'Login Successful',
        data: user,
        access_token,
        refresh_token,
      };
    } catch (error) {
      // Re-throw known exceptions
      if (
        error instanceof BadRequestException ||
        error instanceof UnauthorizedException
      ) {
        throw error;
      }

      // Handle unknown errors
      throw new InternalServerErrorException(
        'Login failed due to server error',
      );
    }
  }

  async signOut(authorizationHeader: string) {
    try {
      console.log('🚪 Starting logout process');
      console.log(
        '🎫 Authorization header received:',
        authorizationHeader ? 'Yes' : 'No',
      );

      if (!authorizationHeader) {
        throw new BadRequestException('Authorization header is required');
      }

      const tokenParts = authorizationHeader.split(' ');
      if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
        throw new BadRequestException(
          'Invalid authorization header format. Expected: Bearer <token>',
        );
      }

      const token = tokenParts[1];

      if (!token) {
        throw new BadRequestException(
          'Token is missing from authorization header',
        );
      }

      console.log('🎫 Token extracted, adding to blacklist...');

      await this.prisma.blacklistToken.create({
        data: { token: token },
      });

      console.log('✅ Token blacklisted successfully');

      return {
        success: true,
        message: 'Logout Successfully',
      };
    } catch (error) {
      // Re-throw known exceptions
      if (error instanceof BadRequestException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Logout failed due to server error',
      );
    }
  }

  async refreshToken(refreshToken: string) {
    try {
      console.log('🔄 Starting token refresh process');
      console.log('🎫 Refresh token received:', refreshToken ? 'Yes' : 'No');

      if (!refreshToken) {
        throw new ForbiddenException('Refresh token is required');
      }

      console.log('🔍 Verifying refresh token...');
      const payload: JwtPayload = await this.jwtService.verifyAsync(
        refreshToken,
        {
          secret: envConfig().JWT_REFRESH_SECRET,
        },
      );

      console.log('✅ Token verified successfully');
      console.log('📋 Payload extracted:', {
        id: payload.id,
        name: payload.name,
      });

      console.log('👤 Looking up user by ID:', payload.id);
      const user = await this.prisma.user.findUnique({
        where: { id: payload.id },
      });

      console.log(
        '👤 User found for refresh:',
        user ? `Yes (${user.name})` : 'No',
      );

      if (!user) {
        throw new ForbiddenException('Invalid refresh token - user not found');
      }

      console.log('🎫 Generating new access token...');
      const newAccessToken = await this.jwtService.signAsync({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      });

      console.log('✅ New access token generated successfully');

      return {
        success: true,
        message: 'Access Token',
        access_token: newAccessToken,
      };
    } catch (error) {
      // Re-throw known exceptions
      if (error instanceof ForbiddenException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'Token refresh failed due to server error',
      );
    }
  }

  getAuthClient(){
    const authClient = new OAuth2Client(
      envConfig().GOOGLE_CLIENTID,
      envConfig().GOOGLE_CLIENT_SECRET,
      envConfig().GOOGLE_CALLBACK_URL
    )
    return authClient
  }

  async googleAuthUrl(deviceId?: string){
    const authClient = this.getAuthClient()
    console.log("google clien", authClient)
    const authUrl = authClient.generateAuthUrl({
      access_type: 'offline',
      scope:[ 'email', 'profile' ],
      prompt: 'consent',
      include_granted_scopes: true
    })
    console.log("auth url ", authUrl, deviceId)
    const url =  `${authUrl}?deviceId=${deviceId ?? deviceId }`
    return { url }
  }

  async googleAuthClientData(code: string){
    const authClient = this.getAuthClient()
    const tokenData = await authClient.getToken(code)
    const tokens = tokenData.tokens
    console.log("tokens: ", tokens)
    
    authClient.setCredentials(tokens)

    const googleAuth = google.oauth2({
      version: 'v2',
      auth: authClient,
    } as any);

    const userInfo = await googleAuth.userinfo.get()
    console.log("user info:", userInfo)
    
    return { userData: userInfo.data  };
  }

  async validateAndLoginGoogleUser(userData, deviceId?: string){
    const { email } = userData
    console.log("email: ", userData, deviceId )
    let existingUser = await this.prisma.user.findUnique({ where: { email }, include: {
          branches: { include: { branch: true } },
          brands: { include: { brand: true } },
        }  })
    console.log("existingUser: ", existingUser)
    if(!existingUser) {
      existingUser = await this.prisma.user.create({data: { name: userData.name, email: userData.email, role: 'MEMBER', phone: userData?.phone || null, password: userData?.password || null }, include: {
          branches: { include: { branch: true } },
          brands: { include: { brand: true } },
        }})
      
        //register notification
      await this.taskQueue.enqueueTask({
          type: 'user_registered',
          user: existingUser,
        }).catch((err) => {
          console.error('Failed to enqueue notification', err);
      });
    }
    if(deviceId) await this.prisma.notificationToken.create({data: {role: existingUser.role, userId: Number(existingUser.id), token: deviceId }})
    
    //notification
    await this.taskQueue.enqueueTask({
        type: 'user_registered',
        user: existingUser,
      }).catch((err) => {
        console.error('Failed to enqueue notification', err);
    });

    const payload: PayloadInterface = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser?.phone || null,
      };

      console.log('🎫 Generating tokens for user:', existingUser.id);
      const access_token = await this.jwtService.signAsync(payload);
      const refresh_token = await this.jwtService.signAsync(payload, {
        secret: envConfig().JWT_REFRESH_SECRET,
        expiresIn: '7d',
      });

      console.log('✅ Login successful for user:', existingUser.id);
      const user = {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
        isVerified: existingUser.isVerified,
        //except member
        brandId:
          existingUser.role != 'MEMBER' && existingUser.brands.length
            ? existingUser.brands[0].brandId
            : null,
        branchId:
          existingUser.role != 'MEMBER' && existingUser.branches.length
            ? existingUser.branches[0].branchId
            : null,
        memberBrands: existingUser.brands,
        memberBranches: existingUser.branches,
      };

      console.log("user: ", user)
      return {
        success: true,
        message: 'Login Successful',
        data: user,
        access_token,
        refresh_token,
      };
  }
}
