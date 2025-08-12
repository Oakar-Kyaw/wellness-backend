import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  ParseIntPipe,
  Request,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserWithProfileDto } from './dto/create-user.dto';
import { UpdateUserWithProfileDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/auth/authguard';
import { Public } from 'src/shared/decorators/public.decorator';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('api/v1/users')
@UseGuards(AuthGuard) // Apply AuthGuard to all routes by default
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Create a new user with profile' })
  @ApiResponse({ status: 201, description: 'User created successfully', type: CreateUserWithProfileDto })
  create(@Body() createUserWithProfileDto: CreateUserWithProfileDto) {
    return this.usersService.create(createUserWithProfileDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get list of users, optionally filtered by role' })
  @ApiQuery({ name: 'role', required: false, description: 'Role to filter users by', example: 'ADMIN' })
  @ApiResponse({ status: 200, description: 'List of users', type: [CreateUserWithProfileDto] })
  async findAll() {
    return this.usersService.findAll();
  }

  @Public()
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserWithProfileDto: UpdateUserWithProfileDto,
    @Request() req
  ) {
    return this.usersService.update(id, updateUserWithProfileDto, req);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }
}
