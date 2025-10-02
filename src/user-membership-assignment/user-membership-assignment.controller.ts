import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { UserMembershipAssignmentService } from './user-membership-assignment.service';
import { CreateUserMembershipAssignmentDto } from './dto/create-user-membership-assignment.dto';
import { UpdateUserMembershipAssignmentDto } from './dto/update-user-membership-assignment.dto';

import {
  UserMembershipAssignmentResponseSingleDto,
  UserMembershipAssignmentListResponseDto,
} from './dto/user-membership-assignment-response.dto'; // <-- adjust path if needed

import { ApiTags, ApiBody, ApiResponse, ApiParam } from '@nestjs/swagger';
import {
  ExistedDataResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';

@ApiTags('User Membership Assignment')
@Controller('api/v1/user-membership-assignments')
export class UserMembershipAssignmentController {
  constructor(
    private readonly userMembershipAssignmentService: UserMembershipAssignmentService,
  ) {}

  @Post()
  @ApiBody({ type: CreateUserMembershipAssignmentDto })
  @ApiResponse({
    status: 201,
    description: 'CREATED_USER_MEMBERSHIP_ASSIGNMENT',
    type: UserMembershipAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 403,
    description: 'Existed_Data',
    type: ExistedDataResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UserMembershipAssignmentResponseSingleDto)
  create(
    @Body()
    createUserMembershipAssignmentDto: CreateUserMembershipAssignmentDto,
  ) {
    return this.userMembershipAssignmentService.create(
      createUserMembershipAssignmentDto,
    );
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_USER_MEMBERSHIP_ASSIGNMENT',
    type: UserMembershipAssignmentListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UserMembershipAssignmentListResponseDto)
  findAll(
    @Query()
    query: {
      userId?: string;
      membershipId?: string;
      brandId?: string;
      branchId?: string;
    },
  ) {
    return this.userMembershipAssignmentService.findAll(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'USER_MEMBERSHIP_ASSIGNMENT_BY_ID',
    type: UserMembershipAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UserMembershipAssignmentResponseSingleDto)
  findOne(@Param('id') id: string) {
    return this.userMembershipAssignmentService.findOne(+id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UserMembershipAssignmentResponseSingleDto })
  @ApiResponse({
    status: 200,
    description: 'UPDATED_USER_MEMBERSHIP_ASSIGNMENT',
    type: UserMembershipAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot update assignment',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UserMembershipAssignmentResponseSingleDto)
  update(
    @Param('id') id: string,
    @Body()
    updateUserMembershipAssignmentDto: UpdateUserMembershipAssignmentDto,
  ) {
    return this.userMembershipAssignmentService.update(
      +id,
      updateUserMembershipAssignmentDto,
    );
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'DELETED_USER_MEMBERSHIP_ASSIGNMENT',
    type: UserMembershipAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UserMembershipAssignmentResponseSingleDto)
  remove(@Param('id') id: string) {
    return this.userMembershipAssignmentService.remove(+id);
  }
}
