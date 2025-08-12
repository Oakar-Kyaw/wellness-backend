import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AttendancesService } from './attendances.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { ApiBody, ApiNotFoundResponse, ApiResponse } from '@nestjs/swagger';
import { AttendanceByIDResponseDto, AttendanceListResponseDto, CreateAttendanceResponseDto, DeleteAttendanceByIDResponseDto, UpdateAttendanceByIDResponseDto } from './dto/attendance-response.dto';

@Controller('api/v1/attendances')
export class AttendancesController {
  constructor(private readonly attendancesService: AttendancesService) {}

  @Post()
  @ApiBody({type: CreateAttendanceDto})
  @ApiResponse({
    status: 200,
    description: 'ATTENDANCES_LISTS',
    type: CreateAttendanceResponseDto,
  })
  create(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendancesService.create(createAttendanceDto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_ATTENDANCES',
    type: AttendanceListResponseDto,
  })
  
  findAll() {
    return this.attendancesService.findAll();
  }

  @ApiResponse({
    status: 200,
    description: 'ATTENDANCES_BY_ID',
    type: AttendanceByIDResponseDto,
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.attendancesService.findOne(+id);
  }

  @ApiBody({type: CreateAttendanceDto})
  @ApiResponse({
    status: 200,
    description: 'UPDATED_ATTENDANCE',
    type: UpdateAttendanceByIDResponseDto,
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAttendanceDto: UpdateAttendanceDto) {
    return this.attendancesService.update(+id, updateAttendanceDto);
  }

  @ApiResponse({
    status: 200,
    description: 'DELETED_ATTENDANCE',
    type: DeleteAttendanceByIDResponseDto,
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendancesService.remove(+id);
  }
}
