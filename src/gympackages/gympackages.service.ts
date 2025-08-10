import { Injectable } from '@nestjs/common';
import { CreateGympackageDto } from './dto/create-gympackage.dto';
import { UpdateGympackageDto } from './dto/update-gympackage.dto';

@Injectable()
export class GympackagesService {
  create(createGympackageDto: CreateGympackageDto) {
    return 'This action adds a new gympackage';
  }

  findAll() {
    return `This action returns all gympackages`;
  }

  findOne(id: number) {
    return `This action returns a #${id} gympackage`;
  }

  update(id: number, updateGympackageDto: UpdateGympackageDto) {
    return `This action updates a #${id} gympackage`;
  }

  remove(id: number) {
    return `This action removes a #${id} gympackage`;
  }
}
