import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Request,
  UseInterceptors,
  UploadedFile,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserWithProfileDto } from './dto/create-user.dto';
import { UpdateUserWithProfileDto } from './dto/update-user.dto';
import { Public } from '../shared/decorators/public.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { Serialize } from '../shared/interceptor/response.interceptor';
import {
  CreatedUserResponseDto,
  DeletedUserResponseDto,
  UpdatedUserResponseDto,
  UserByIdResponseDto,
  UserListResponseDto,
} from './dto/user-response.dto';
import {
  ExistedDataResponseDto,
  NotFoundResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImageCompressionPipe } from 'src/shared/utils/image-compression';
//import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('Users')
@Controller('api/v1/users')
//@UseGuards(AuthGuard) // Apply AuthGuard to all routes by default
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Serialize(CreatedUserResponseDto)
  @UseInterceptors(FileInterceptor('photoUrl'))
  @Post()
  @ApiBody({ type: CreateUserWithProfileDto })
  @ApiResponse({
    status: 201,
    description: 'User created successfully',
    type: CreatedUserResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  create(
    @Body() createUserWithProfileDto: CreateUserWithProfileDto,
    @UploadedFile(ImageCompressionPipe) file?: Express.Multer.File,
  ) {
    return this.usersService.create(createUserWithProfileDto, file);
  }

  @Get()
  @Serialize(UserListResponseDto)
  @ApiOperation({ summary: 'Get list of users, optionally filtered by role' })
  //  @ApiQuery({ name: 'role', required: false, description: 'Role to filter users by', example: 'ADMIN' })
  @ApiResponse({
    status: 200,
    description: 'List of users',
    type: UserListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  async findAll(
    @Query() query: { role: string; brand: number; branch: number },
  ) {
    return this.usersService.findAll(query);
  }

  @Serialize(UserByIdResponseDto)
  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'USER_BY_ID',
    type: UserByIdResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'No_Data',
    type: NotFoundResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  // @UseInterceptors(FileInterceptor("photo"))
  @Serialize(UpdatedUserResponseDto)
  @UseInterceptors(FileInterceptor('photoUrl'))
  @Patch(':id')
  @ApiResponse({
    status: 200,
    description: 'UPDATE_USER_BY_ID',
    type: UpdatedUserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Not_Data',
    type: ExistedDataResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: "You cannot edit other's user",
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserWithProfileDto: UpdateUserWithProfileDto,
    @Request() req,
    @UploadedFile(ImageCompressionPipe) file?: Express.Multer.File,
  ) {
    return this.usersService.update(id, updateUserWithProfileDto, req, file);
  }

  @Delete(':id')
  @Serialize(DeletedUserResponseDto)
  @ApiResponse({
    status: 200,
    description: 'DELETE_USER_BY_ID',
    type: DeletedUserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Not_Data',
    type: ExistedDataResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: "You cannot delete other user's data",
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  @Serialize(UpdatedUserResponseDto)
  @Patch(':id/member-brand')
  @ApiResponse({
    status: 200,
    description: 'UPDATED_BRAND_AND_BRANCH_FOR_MEMBER',
    type: UpdatedUserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Not_Data',
    type: ExistedDataResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  updateBrandAndBranch(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: { brand: string[]; branch: string[] },
  ) {
    return this.usersService.updateBrandAndBranchForMember(id, data);
  }
}
