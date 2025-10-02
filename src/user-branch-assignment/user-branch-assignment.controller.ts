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
import { UserBranchAssignmentService } from './user-branch-assignment.service';
import { CreateUserBranchAssignmentDto } from './dto/create-user-branch-assignment.dto';
import { UpdateUserBranchAssignmentDto } from './dto/update-user-branch-assignment.dto';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import {
  UserBranchAssignmentListResponseDto,
  UserBranchAssignmentResponseSingleDto,
} from './dto/user-branch-assignment-response.dto';
import { Serialize } from 'src/shared/interceptor/response.interceptor';

@Controller('user-branch-assignment')
export class UserBranchAssignmentController {
  constructor(
    private readonly userBranchAssignmentService: UserBranchAssignmentService,
  ) {}

  @Post()
  @ApiBody({ type: CreateUserBranchAssignmentDto })
  @ApiResponse({ status: 201, type: UserBranchAssignmentResponseSingleDto })
  @Serialize(UserBranchAssignmentResponseSingleDto)
  create(@Body() createUserBranchAssignmentDto: CreateUserBranchAssignmentDto) {
    return this.userBranchAssignmentService.create(
      createUserBranchAssignmentDto,
    );
  }

  @Get()
  @ApiResponse({ status: 200, type: [UserBranchAssignmentListResponseDto] })
  @Serialize(UserBranchAssignmentListResponseDto)
  findAll(@Query() query: { userId?: string; branchId?: string }) {
    return this.userBranchAssignmentService.findAll(query);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: UserBranchAssignmentResponseSingleDto })
  @Serialize(UserBranchAssignmentResponseSingleDto)
  findOne(@Param('id') id: string) {
    return this.userBranchAssignmentService.findOne(+id);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateUserBranchAssignmentDto })
  @ApiResponse({ status: 200, type: UserBranchAssignmentResponseSingleDto })
  @Serialize(UserBranchAssignmentResponseSingleDto)
  update(
    @Param('id') id: string,
    @Body() updateUserBranchAssignmentDto: UpdateUserBranchAssignmentDto,
  ) {
    return this.userBranchAssignmentService.update(
      +id,
      updateUserBranchAssignmentDto,
    );
  }

  @Delete(':id')
  @ApiResponse({ status: 200, type: UserBranchAssignmentResponseSingleDto })
  @Serialize(UserBranchAssignmentResponseSingleDto)
  remove(@Param('id') id: string) {
    return this.userBranchAssignmentService.remove(+id);
  }
}
