import { Injectable } from '@nestjs/common';
import { CreateMembershipassigmentDto } from './dto/create-membershipassigment.dto';
import { UpdateMembershipassigmentDto } from './dto/update-membershipassigment.dto';

@Injectable()
export class MembershipassigmentsService {
  create(createMembershipassigmentDto: CreateMembershipassigmentDto) {
    return 'This action adds a new membershipassigment';
  }

  findAll() {
    return `This action returns all membershipassigments`;
  }

  findOne(id: number) {
    return `This action returns a #${id} membershipassigment`;
  }

  update(id: number, updateMembershipassigmentDto: UpdateMembershipassigmentDto) {
    return `This action updates a #${id} membershipassigment`;
  }

  remove(id: number) {
    return `This action removes a #${id} membershipassigment`;
  }
}
