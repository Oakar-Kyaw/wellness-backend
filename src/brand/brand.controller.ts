import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { BrandService } from './brand.service';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Public } from 'src/shared/decorators/public.decorator';
import { Serialize } from 'src/shared/interceptor/response.interceptor';
import {
  AllBrandResponseDto,
  BrandByIDResponseDto,
  CreatedBrandResponseDto,
} from './dto/brand-reponse.dto';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
import {
  ExistedDataResponseDto,
  NotFoundResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from 'src/shared/interceptor/error-response.dto';

@Controller('api/v1/brands')
export class BrandController {
  constructor(private readonly brandService: BrandService) {}

  @Public()
  @Post()
  @Serialize(CreatedBrandResponseDto)
  @ApiResponse({
    status: 201,
    description: 'BRAND_CREATED',
    type: CreatedBrandResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot create brand',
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
  create(@Body() createBrandDto: CreateBrandDto) {
    return this.brandService.create(createBrandDto);
  }
  @Public()
  @Get()
  @Serialize(AllBrandResponseDto)
  @ApiResponse({
    status: 201,
    description: 'LIST_ALL_BRAND',
    type: AllBrandResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot view brand',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  findAll() {
    return this.brandService.findAll();
  }
  @Public()
  @Serialize(BrandByIDResponseDto)
  @ApiResponse({
    status: 201,
    description: 'BRAND_BY_ID',
    type: BrandByIDResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot view brand',
    type: UnauthorizeResponseDto,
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
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.brandService.findOne(+id);
  }
  @Public()
  @Serialize(BrandByIDResponseDto)
  @ApiBody({ type: CreateBrandDto })
  @ApiResponse({
    status: 201,
    description: 'BRAND_BY_ID',
    type: BrandByIDResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot update brand',
    type: UnauthorizeResponseDto,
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
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBrandDto: UpdateBrandDto) {
    return this.brandService.update(+id, updateBrandDto);
  }
  @Public()
  @Serialize(BrandByIDResponseDto)
  @ApiResponse({
    status: 201,
    description: 'BRAND_BY_ID',
    type: BrandByIDResponseDto,
  })
  @ApiResponse({
    status: 401,
    description: 'You cannot delete brand',
    type: UnauthorizeResponseDto,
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
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.brandService.remove(+id);
  }
}
