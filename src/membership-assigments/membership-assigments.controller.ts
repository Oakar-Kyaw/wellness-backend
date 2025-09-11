import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  Query,
} from '@nestjs/common';
import { MembershipassigmentsService } from './membership-assigments.service';
import { UpdateMembershipassigmentDto } from './dto/update-membershipassigment.dto';
import { CreateMembershipAssignmentDto } from './dto/create-membershipassigment.dto';
import {
  CreateMembershipAssignmentResponseDto,
  UpdateMembershipAssignmentResponseDto,
  DeleteMembershipAssignmentResponseDto,
  MembershipAssignmentListResponseDto,
  GetMembershipAssignmentByIDResponseDto,
} from './dto/membership-assignment-response.dto'; // adjust path if needed
import { ApiResponse, ApiTags, ApiBody, ApiParam } from '@nestjs/swagger';
import {
  ExistedDataResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';

@ApiTags('Membership Assignments')
@Controller('api/v1/membership-assigments')
export class MembershipassigmentsController {
  constructor(
    private readonly membershipassigmentsService: MembershipassigmentsService,
  ) {}

  @Post()
  @ApiBody({ type: CreateMembershipAssignmentDto })
  @ApiResponse({
    status: 201,
    description: 'CREATED_MEMBERSHIP_ASSIGNMENT',
    type: CreateMembershipAssignmentResponseDto,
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
  @Serialize(CreateMembershipAssignmentResponseDto)
  create(@Body() createMembershipassigmentDto: CreateMembershipAssignmentDto) {
    return this.membershipassigmentsService.create(
      createMembershipassigmentDto,
    );
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_MEMBERSHIP_ASSIGNMENTS',
    type: MembershipAssignmentListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(MembershipAssignmentListResponseDto)
  findAll(@Query() queryData: { brandId?: number; branchId?: number }) {
    return this.membershipassigmentsService.findAll(queryData);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'MEMBERSHIP_ASSIGNMENT_BY_ID',
    type: GetMembershipAssignmentByIDResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(GetMembershipAssignmentByIDResponseDto)
  findOne(@Param('id') id: string) {
    return this.membershipassigmentsService.findOne(+id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateMembershipassigmentDto })
  @ApiResponse({
    status: 200,
    description: 'UPDATED_MEMBERSHIP_ASSIGNMENT',
    type: UpdateMembershipAssignmentResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot update package',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(UpdateMembershipAssignmentResponseDto)
  update(
    @Param('id') id: string,
    @Body() updateMembershipassigmentDto: UpdateMembershipassigmentDto,
    @Request() req,
  ) {
    return this.membershipassigmentsService.update(
      +id,
      updateMembershipassigmentDto,
      req,
    );
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'DELETED_MEMBERSHIP_ASSIGNMENT',
    type: DeleteMembershipAssignmentResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(DeleteMembershipAssignmentResponseDto)
  remove(@Param('id') id: string) {
    return this.membershipassigmentsService.remove(+id);
  }
}
