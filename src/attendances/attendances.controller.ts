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
import { AttendancesService } from './attendances.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { ApiBody, ApiExtraModels, ApiResponse } from '@nestjs/swagger';
import {
  AttendanceByIDResponseDto,
  AttendanceListResponseDto,
  CreateAttendanceResponseDto,
  DeleteAttendanceByIDResponseDto,
  UpdateAttendanceByIDResponseDto,
} from './dto/attendance-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';
import {
  ExistedDataResponseDto,
  NotFoundResponseDto,
  ServerErrorResponseDto,
} from '../shared/interceptor/error-response.dto';

@ApiExtraModels(CreateAttendanceDto, UpdateAttendanceDto)
@Controller('api/v1/attendances')
export class AttendancesController {
  constructor(private readonly attendancesService: AttendancesService) {}

  @Post()
  @ApiBody({ type: CreateAttendanceDto })
  @ApiResponse({
    status: 200,
    description: 'ATTENDANCES_LISTS',
    type: CreateAttendanceResponseDto,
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
  @Serialize(CreateAttendanceResponseDto)
  create(@Body() createAttendanceDto: CreateAttendanceDto) {
    return this.attendancesService.create(createAttendanceDto);
  }

  @Get()
  @Serialize(AttendanceListResponseDto)
  @ApiResponse({
    status: 200,
    description: 'LIST_OF_ATTENDANCES',
    type: AttendanceListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  findAll(@Query() queryData: { brandId?: number; branchId?: number }) {
    return this.attendancesService.findAll(queryData);
  }

  @Serialize(AttendanceByIDResponseDto)
  @ApiResponse({
    status: 200,
    description: 'ATTENDANCES_BY_ID',
    type: AttendanceByIDResponseDto,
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
    return this.attendancesService.findOne(+id);
  }

  @Serialize(UpdateAttendanceByIDResponseDto)
  @ApiBody({ type: UpdateAttendanceDto })
  @ApiResponse({
    status: 200,
    description: 'UPDATED_ATTENDANCE',
    type: UpdateAttendanceByIDResponseDto,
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
  update(
    @Param('id') id: string,
    @Body() updateAttendanceDto: UpdateAttendanceDto,
  ) {
    return this.attendancesService.update(+id, updateAttendanceDto);
  }

  @Serialize(DeleteAttendanceByIDResponseDto)
  @ApiResponse({
    status: 200,
    description: 'DELETED_ATTENDANCE',
    type: DeleteAttendanceByIDResponseDto,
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
    return this.attendancesService.remove(+id);
  }
}
