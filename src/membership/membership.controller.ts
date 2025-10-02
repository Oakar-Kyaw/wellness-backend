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
import { MembershipService } from './membership.service';
import { UpdateMembershipassigmentDto } from './dto/update-membership.dto';
import { CreateMembershipDto } from './dto/create-membership.dto';
import {
  CreateMembershipResponseDto,
  UpdateMembershipResponseDto,
  DeleteMembershipResponseDto,
  MembershipListResponseDto,
  GetMembershipByIDResponseDto,
} from './dto/membership-response.dto'; // adjust path if needed
import { ApiResponse, ApiTags, ApiBody, ApiParam } from '@nestjs/swagger';
import {
  ExistedDataResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';
import { Public } from 'src/shared/decorators/public.decorator';

@ApiTags('Membership')
@Controller('api/v1/memberships')
export class MembershipassigmentsController {
  constructor(private readonly membershipService: MembershipService) {}

  @Post()
  @ApiBody({ type: CreateMembershipDto })
  @ApiResponse({
    status: 201,
    description: 'CREATED_MEMBERSHIP',
    type: CreateMembershipResponseDto,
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
  @Serialize(CreateMembershipResponseDto)
  create(@Body() createMembershipDto: CreateMembershipDto) {
    return this.membershipService.create(createMembershipDto);
  }

  @Public()
  @Get()
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_MEMBERSHIP',
    type: MembershipListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(MembershipListResponseDto)
  findAll(@Query() queryData: { brandId?: number; branchId?: number }) {
    return this.membershipService.findAll(queryData);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'MEMBERSHIP_ASSIGNMENT_BY_ID',
    type: GetMembershipByIDResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(GetMembershipByIDResponseDto)
  findOne(@Param('id') id: string) {
    return this.membershipService.findOne(+id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateMembershipassigmentDto })
  @ApiResponse({
    status: 200,
    description: 'UPDATED_MEMBERSHIP',
    type: UpdateMembershipResponseDto,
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
  @Serialize(UpdateMembershipResponseDto)
  update(
    @Param('id') id: string,
    @Body() updateMembershipassigmentDto: UpdateMembershipassigmentDto,
    @Request() req,
  ) {
    return this.membershipService.update(
      +id,
      updateMembershipassigmentDto,
      req,
    );
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({
    status: 200,
    description: 'DELETED_MEMBERSHIP',
    type: DeleteMembershipResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(DeleteMembershipResponseDto)
  remove(@Param('id') id: string) {
    return this.membershipService.remove(+id);
  }
}
