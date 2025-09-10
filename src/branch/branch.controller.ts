import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { BranchService } from './branch.service';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { Serialize } from 'src/shared/interceptor/response.interceptor';
import {
  BranchResponseByIDDto,
  AllBranchResponseDto,
} from './dto/branch-response.dto';

@Controller('api/v1/branch')
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @Post()
  @Serialize(BranchResponseByIDDto)
  create(@Body() createBranchDto: CreateBranchDto) {
    return this.branchService.create(createBranchDto);
  }

  @Get()
  @Serialize(AllBranchResponseDto)
  findAll() {
    return this.branchService.findAll();
  }

  @Get(':id')
  @Serialize(BranchResponseByIDDto)
  findOne(@Param('id') id: string) {
    return this.branchService.findOne(+id);
  }

  @Patch(':id')
  @Serialize(BranchResponseByIDDto)
  update(@Param('id') id: string, @Body() updateBranchDto: UpdateBranchDto) {
    return this.branchService.update(+id, updateBranchDto);
  }

  @Delete(':id')
  @Serialize(BranchResponseByIDDto)
  remove(@Param('id') id: string) {
    return this.branchService.remove(+id);
  }
}
