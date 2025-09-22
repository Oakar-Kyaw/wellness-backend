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
import { GympackagesService } from './gym-packages.service';
import { CreateGymPackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';
import {
  CreatedGymPackageResponseDto,
  DeleteGymPackageByIDResponseDto,
  GymPackageByIDResponseDto,
  GymPackageListResponseDto,
  UpdateGymPackageByIDResponseDto,
} from './dto/gym-package-response.dto';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Serialize } from '../shared/interceptor/response.interceptor';
import {
  ExistedDataResponseDto,
  NotFoundResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';

@ApiTags('gym-packages')
@Controller('/api/v1/gym-packages')
export class GympackagesController {
  constructor(private readonly gympackagesService: GympackagesService) {}

  @Post()
  @ApiBody({ type: CreateGymPackageDto })
  @Serialize(CreatedGymPackageResponseDto)
  @ApiResponse({
    status: 201,
    description: 'GYM_PACKAGE_CREATED',
    type: CreatedGymPackageResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot create package',
    type: UnauthorizeResponseDto,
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
  create(@Request() req, @Body() createGympackageDto: CreateGymPackageDto) {
    return this.gympackagesService.create(req, createGympackageDto);
  }

  @Get()
  @Serialize(GymPackageListResponseDto)
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_GYM_PACKAGES',
    type: GymPackageListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  findAll(@Query() queryData: { brandId?: number; branchId?: number }) {
    return this.gympackagesService.findAll(queryData);
  }

  @Get(':id')
  @Serialize(GymPackageByIDResponseDto)
  @ApiResponse({
    status: 200,
    description: 'GYM_PACKAGE_BY_ID',
    type: GymPackageByIDResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'No_Data',
    type: NotFoundResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot create package',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  findOne(@Param('id') id: string) {
    return this.gympackagesService.findOne(+id);
  }

  @Patch(':id')
  @Serialize(UpdateGymPackageByIDResponseDto)
  @ApiBody({ type: CreateGymPackageDto })
  @ApiResponse({
    status: 200,
    description: 'UPDATE_GYM_PACKAGE_BY_ID',
    type: UpdateGymPackageByIDResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'No_Data',
    type: NotFoundResponseDto,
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
  update(
    @Param('id') id: string,
    @Body() updateGympackageDto: UpdateGympackageDto,
    @Request() req,
  ) {
    return this.gympackagesService.update(+id, updateGympackageDto, req);
  }

  @Delete(':id')
  @Serialize(DeleteGymPackageByIDResponseDto)
  @ApiResponse({
    status: 200,
    description: 'DELETE_GYM_PACKAGE',
    type: DeleteGymPackageByIDResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'No_Data',
    type: NotFoundResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot delete package',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  remove(@Param('id') id: string, @Request() req) {
    return this.gympackagesService.remove(+id, req);
  }
}
