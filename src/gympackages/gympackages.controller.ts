import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { GympackagesService } from './gympackages.service';
import { CreateGympackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';

@Controller('gympackages')
export class GympackagesController {
  constructor(private readonly gympackagesService: GympackagesService) {}

  @Post()
  create(@Body() createGympackageDto: CreateGympackageDto) {
    return this.gympackagesService.create(createGympackageDto);
  }

  @Get()
  findAll() {
    return this.gympackagesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gympackagesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGympackageDto: UpdateGympackageDto) {
    return this.gympackagesService.update(+id, updateGympackageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.gympackagesService.remove(+id);
  }
}
