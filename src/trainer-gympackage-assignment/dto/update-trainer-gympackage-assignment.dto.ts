import { PartialType } from '@nestjs/swagger';
import { CreateTrainerGympackageAssignmentDto } from './create-trainer-gympackage-assignment.dto';

export class UpdateTrainerGympackageAssignmentDto extends PartialType(
  CreateTrainerGympackageAssignmentDto,
) {}
