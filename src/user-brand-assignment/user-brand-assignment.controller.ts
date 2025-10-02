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
import { UserBrandAssignmentService } from './user-brand-assignment.service';
import { CreateUserBrandAssignmentDto } from './dto/create-user-brand-assignment.dto';
import { UpdateUserBrandAssignmentDto } from './dto/update-user-brand-assignment.dto';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import {
  UserBrandAssignmentListResponseDto,
  UserBrandAssignmentResponseSingleDto,
} from './dto/user-brand-assignment-response.dto';
import { Serialize } from 'src/shared/interceptor/response.interceptor';

@Controller('user-brand-assignment')
export class UserBrandAssignmentController {
  constructor(
    private readonly userBrandAssignmentService: UserBrandAssignmentService,
  ) {}

  @Post()
  @ApiBody({ type: CreateUserBrandAssignmentDto })
  @ApiResponse({ status: 201, type: UserBrandAssignmentResponseSingleDto })
  @Serialize(UserBrandAssignmentResponseSingleDto)
  create(@Body() createUserBrandAssignmentDto: CreateUserBrandAssignmentDto) {
    return this.userBrandAssignmentService.create(createUserBrandAssignmentDto);
  }

  @Get()
  @ApiResponse({ status: 200, type: [UserBrandAssignmentListResponseDto] })
  @Serialize(UserBrandAssignmentListResponseDto)
  findAll(@Query() query: { userId?: string; brandId?: string }) {
    return this.userBrandAssignmentService.findAll(query);
  }

  @Get(':id')
  @ApiResponse({ status: 200, type: UserBrandAssignmentResponseSingleDto })
  @Serialize(UserBrandAssignmentResponseSingleDto)
  findOne(@Param('id') id: string) {
    return this.userBrandAssignmentService.findOne(+id);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateUserBrandAssignmentDto })
  @ApiResponse({ status: 200, type: UserBrandAssignmentResponseSingleDto })
  @Serialize(UserBrandAssignmentResponseSingleDto)
  update(
    @Param('id') id: string,
    @Body() updateUserBrandAssignmentDto: UpdateUserBrandAssignmentDto,
  ) {
    return this.userBrandAssignmentService.update(
      +id,
      updateUserBrandAssignmentDto,
    );
  }

  @Delete(':id')
  @ApiResponse({ status: 200, type: UserBrandAssignmentResponseSingleDto })
  @Serialize(UserBrandAssignmentResponseSingleDto)
  remove(@Param('id') id: string) {
    return this.userBrandAssignmentService.remove(+id);
  }
}
