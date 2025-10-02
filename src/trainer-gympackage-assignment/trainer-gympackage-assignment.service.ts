import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTrainerGympackageAssignmentDto } from './dto/create-trainer-gympackage-assignment.dto';
import { UpdateTrainerGympackageAssignmentDto } from './dto/update-trainer-gympackage-assignment.dto';
import { PrismaService } from 'src/shared/prisma/prisma.service';

@Injectable()
export class TrainerGympackageAssignmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    createTrainerGympackageAssignmentDto: CreateTrainerGympackageAssignmentDto,
  ) {
    const { trainerId, packageId } = createTrainerGympackageAssignmentDto;

    const existingTrainer = await this.prisma.user.findUnique({
      where: { id: trainerId },
    });
    if (!existingTrainer)
      throw new NotFoundException(`Trainer with id ${trainerId} not found`);

    const existingGymPackage = await this.prisma.gymPackage.findUnique({
      where: { id: packageId },
    });
    if (!existingGymPackage)
      throw new NotFoundException(`Gym Package with id ${packageId} not found`);

    const assignment = await this.prisma.trainerGymPackageAssignment.create({
      data: {
        ...createTrainerGympackageAssignmentDto,
      },
      include: {
        trainer: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'CREATED_TRAINER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }

  async findAll(query?: { trainerId?: string; packageId?: string }) {
    const assignments = await this.prisma.trainerGymPackageAssignment.findMany({
      where: {
        isDeleted: false,
        ...(query && query.trainerId && { trainerId: Number(query.trainerId) }),
        ...(query && query.packageId && { packageId: Number(query.packageId) }),
      },
      include: {
        trainer: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'FETCHED_TRAINER_GYMPACKAGE_ASSIGNMENTS',
      data: assignments,
    };
  }

  async findOne(id: number) {
    const assignment = await this.prisma.trainerGymPackageAssignment.findUnique(
      {
        where: { id },
        include: {
          trainer: true,
          package: true,
        },
      },
    );

    if (!assignment)
      throw new NotFoundException(
        `TrainerGymPackageAssignment with id ${id} not found`,
      );

    return {
      success: true,
      message: 'FETCHED_TRAINER_GYMPACKAGE_ASSIGNMENT_BY_ID',
      data: assignment,
    };
  }

  async update(
    id: number,
    updateTrainerGympackageAssignmentDto: UpdateTrainerGympackageAssignmentDto,
  ) {
    const existingAssignment =
      await this.prisma.trainerGymPackageAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment)
      throw new NotFoundException(
        `TrainerGymPackageAssignment with id ${id} not found`,
      );

    if (updateTrainerGympackageAssignmentDto.trainerId) {
      const existingTrainer = await this.prisma.user.findUnique({
        where: { id: updateTrainerGympackageAssignmentDto.trainerId },
      });
      if (!existingTrainer)
        throw new NotFoundException(
          `Trainer with id ${updateTrainerGympackageAssignmentDto.trainerId} not found`,
        );
    }

    if (updateTrainerGympackageAssignmentDto.packageId) {
      const existingGymPackage = await this.prisma.gymPackage.findUnique({
        where: { id: updateTrainerGympackageAssignmentDto.packageId },
      });
      if (!existingGymPackage)
        throw new NotFoundException(
          `Gym Package with id ${updateTrainerGympackageAssignmentDto.packageId} not found`,
        );
    }

    const assignment = await this.prisma.trainerGymPackageAssignment.update({
      where: { id },
      data: {
        ...updateTrainerGympackageAssignmentDto,
      },
      include: {
        trainer: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'UPDATED_TRAINER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }

  async remove(id: number) {
    const existingAssignment =
      await this.prisma.trainerGymPackageAssignment.findUnique({
        where: { id },
      });

    if (!existingAssignment)
      throw new NotFoundException(
        `TrainerGymPackageAssignment with id ${id} not found`,
      );

    const assignment = await this.prisma.trainerGymPackageAssignment.update({
      where: { id },
      data: { isDeleted: true },
      include: {
        trainer: true,
        package: true,
      },
    });

    return {
      success: true,
      message: 'DELETED_TRAINER_GYMPACKAGE_ASSIGNMENT',
      data: assignment,
    };
  }
}
