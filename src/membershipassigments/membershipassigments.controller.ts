import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MembershipassigmentsService } from './membershipassigments.service';
import { CreateMembershipassigmentDto } from './dto/create-membershipassigment.dto';
import { UpdateMembershipassigmentDto } from './dto/update-membershipassigment.dto';

@Controller('membershipassigments')
export class MembershipassigmentsController {
  constructor(private readonly membershipassigmentsService: MembershipassigmentsService) {}

  @Post()
  create(@Body() createMembershipassigmentDto: CreateMembershipassigmentDto) {
    return this.membershipassigmentsService.create(createMembershipassigmentDto);
  }

  @Get()
  findAll() {
    return this.membershipassigmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.membershipassigmentsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMembershipassigmentDto: UpdateMembershipassigmentDto) {
    return this.membershipassigmentsService.update(+id, updateMembershipassigmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.membershipassigmentsService.remove(+id);
  }
}
