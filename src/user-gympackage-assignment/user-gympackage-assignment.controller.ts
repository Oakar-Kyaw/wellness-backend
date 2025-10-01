import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { UserGympackageAssignmentService } from './user-gympackage-assignment.service';
import { CreateUserGymPackageAssignmentDto } from './dto/create-user-gympackage-assignment.dto';
import { UpdateUserGympackageAssignmentDto } from './dto/update-user-gympackage-assignment.dto';
import {
  UserGymPackageAssignmentListResponseDto,
  UserGymPackageAssignmentResponseSingleDto,
} from './dto/user-package-assignment-response.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiNotFoundResponse,
} from '@nestjs/swagger';
import { Serialize } from 'src/shared/interceptor/response.interceptor';

@ApiTags('User Gym Package Assignment')
@Controller('user-gympackage-assignment')
export class UserGympackageAssignmentController {
  constructor(
    private readonly userGympackageAssignmentService: UserGympackageAssignmentService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new user gym package assignment' })
  @ApiBody({ type: CreateUserGymPackageAssignmentDto })
  @ApiResponse({
    status: 201,
    description: 'The assignment has been successfully created.',
    type: UserGymPackageAssignmentResponseSingleDto,
  })
  @ApiNotFoundResponse({ description: 'User or Gym Package not found.' })
  @Serialize(UserGymPackageAssignmentResponseSingleDto)
  create(
    @Body()
    createUserGympackageAssignmentDto: CreateUserGymPackageAssignmentDto,
  ) {
    return this.userGympackageAssignmentService.create(
      createUserGympackageAssignmentDto,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all user gym package assignments' })
  @ApiQuery({
    name: 'userId',
    required: false,
    description: 'Filter assignments by User ID',
  })
  @ApiQuery({
    name: 'packageId',
    required: false,
    description: 'Filter assignments by Gym Package ID',
  })
  @ApiResponse({
    status: 200,
    description: 'A list of assignments retrieved successfully.',
    type: UserGymPackageAssignmentListResponseDto,
  })
  @Serialize(UserGymPackageAssignmentListResponseDto)
  findAll(@Query() query: { userId?: string; packageId?: string }) {
    return this.userGympackageAssignmentService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user gym package assignment by ID' })
  @ApiParam({ name: 'id', description: 'Assignment ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Assignment retrieved successfully.',
    type: UserGymPackageAssignmentResponseSingleDto,
  })
  @ApiNotFoundResponse({ description: 'UserGymPackageAssignment not found.' })
  @Serialize(UserGymPackageAssignmentResponseSingleDto)
  findOne(@Param('id') id: string) {
    return this.userGympackageAssignmentService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user gym package assignment' })
  @ApiParam({ name: 'id', description: 'Assignment ID', example: 1 })
  @ApiBody({ type: UpdateUserGympackageAssignmentDto })
  @ApiResponse({
    status: 200,
    description: 'Assignment updated successfully.',
    type: UserGymPackageAssignmentResponseSingleDto,
  })
  @ApiNotFoundResponse({
    description: 'Assignment, User, or Gym Package not found.',
  })
  @Serialize(UserGymPackageAssignmentResponseSingleDto)
  update(
    @Param('id') id: string,
    @Body()
    updateUserGympackageAssignmentDto: UpdateUserGympackageAssignmentDto,
  ) {
    return this.userGympackageAssignmentService.update(
      +id,
      updateUserGympackageAssignmentDto,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Soft delete a user gym package assignment' })
  @ApiParam({ name: 'id', description: 'Assignment ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Assignment successfully deleted (soft deleted).',
    type: UserGymPackageAssignmentResponseSingleDto,
  })
  @ApiNotFoundResponse({ description: 'UserGymPackageAssignment not found.' })
  @Serialize(UserGymPackageAssignmentResponseSingleDto)
  remove(@Param('id') id: string) {
    return this.userGympackageAssignmentService.remove(+id);
  }
}
