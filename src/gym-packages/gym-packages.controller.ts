import { Controller, Get, Post, Body, Patch, Param, Delete, Request } from '@nestjs/common';
import { GympackagesService } from './gym-packages.service';
import { CreateGymPackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';
import {
  CreateGymPackageResponseDto,
  UpdateGymPackageResponseDto,
  DeleteGymPackageResponseDto,
  GymPackageListResponseDto,
} from './dto/gym-package-response.dto';
import { ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('gym-packages')
@Controller('/api/v1/gym-packages')
export class GympackagesController {
  constructor(private readonly gympackagesService: GympackagesService) {}

  @Post()
  @ApiBody({ type: CreateGymPackageDto })
  @ApiResponse({
    status: 201,
    description: 'GYM_PACKAGE_CREATED',
    type: CreateGymPackageResponseDto,
  })
  create(@Request() req ,@Body() createGympackageDto: CreateGymPackageDto) {
    return this.gympackagesService.create(req, createGympackageDto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_GYM_PACKAGES',
    type: GymPackageListResponseDto,
  })
  findAll() {
    return this.gympackagesService.findAll();
  }

  @Get(':id')
  @ApiResponse({
    status: 200,
    description: 'GYM_PACKAGE_BY_ID',
    type: CreateGymPackageResponseDto,
  })
  findOne(@Param('id') id: string) {
    return this.gympackagesService.findOne(+id);
  }

  @Patch(':id')
  @ApiBody({ type: CreateGymPackageDto })
  @ApiResponse({
    status: 200,
    description: 'GYM_PACKAGE_UPDATED',
    type: UpdateGymPackageResponseDto,
  })
  update(@Param('id') id: string, @Body() updateGympackageDto: UpdateGympackageDto, @Request() req) {
    return this.gympackagesService.update(+id, updateGympackageDto, req);
  }

  @Delete(':id')
  @ApiResponse({
    status: 200,
    description: 'GYM_PACKAGE_DELETED',
    type: DeleteGymPackageResponseDto,
  })
  remove(@Param('id') id: string, @Request() req) {
    return this.gympackagesService.remove(+id, req);
  }
}
