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
import { TrainerGympackageAssignmentService } from './trainer-gympackage-assignment.service';
import { CreateTrainerGympackageAssignmentDto } from './dto/create-trainer-gympackage-assignment.dto';
import { UpdateTrainerGympackageAssignmentDto } from './dto/update-trainer-gympackage-assignment.dto';
import {
  TrainerGymPackageAssignmentListResponseDto,
  TrainerGymPackageAssignmentResponseSingleDto,
} from './dto/trainer-gympackage-assignment-response.dto';
import { ApiTags, ApiBody, ApiResponse, ApiParam } from '@nestjs/swagger';
import {
  ExistedDataResponseDto,
  ServerErrorResponseDto,
  UnauthorizeResponseDto,
} from '../shared/interceptor/error-response.dto';
import { Serialize } from '../shared/interceptor/response.interceptor';

@ApiTags('Trainer-GymPackage Assignments')
@Controller('api/v1/trainer-gympackage-assignments')
export class TrainerGympackageAssignmentController {
  constructor(
    private readonly trainerGympackageAssignmentService: TrainerGympackageAssignmentService,
  ) {}

  @Post()
  @ApiBody({ type: CreateTrainerGympackageAssignmentDto })
  @ApiResponse({
    status: 201,
    description: 'Trainer-GymPackage assignment created successfully',
    type: TrainerGymPackageAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 403,
    description: 'Assignment already exists',
    type: ExistedDataResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(TrainerGymPackageAssignmentResponseSingleDto)
  create(@Body() dto: CreateTrainerGympackageAssignmentDto) {
    return this.trainerGympackageAssignmentService.create(dto);
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'List of Trainer-GymPackage assignments',
    type: TrainerGymPackageAssignmentListResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(TrainerGymPackageAssignmentListResponseDto)
  findAll(@Query() query: { trainerId?: string; packageId?: string }) {
    return this.trainerGympackageAssignmentService.findAll(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiResponse({
    status: 200,
    description: 'Trainer-GymPackage assignment by ID',
    type: TrainerGymPackageAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(TrainerGymPackageAssignmentResponseSingleDto)
  findOne(@Param('id') id: string) {
    return this.trainerGympackageAssignmentService.findOne(+id);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiBody({ type: UpdateTrainerGympackageAssignmentDto })
  @ApiResponse({
    status: 200,
    description: 'Trainer-GymPackage assignment updated successfully',
    type: TrainerGymPackageAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized to update this assignment',
    type: UnauthorizeResponseDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(TrainerGymPackageAssignmentResponseSingleDto)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateTrainerGympackageAssignmentDto,
  ) {
    return this.trainerGympackageAssignmentService.update(+id, dto);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: Number, required: true })
  @ApiResponse({
    status: 200,
    description: 'Trainer-GymPackage assignment deleted successfully',
    type: TrainerGymPackageAssignmentResponseSingleDto,
  })
  @ApiResponse({
    status: 500,
    description: 'Internal Server Error',
    type: ServerErrorResponseDto,
  })
  @Serialize(TrainerGymPackageAssignmentResponseSingleDto)
  remove(@Param('id') id: string) {
    return this.trainerGympackageAssignmentService.remove(+id);
  }
}
