import { Module } from '@nestjs/common';
import { MembershipassigmentsService } from './membershipassigments.service';
import { MembershipassigmentsController } from './membershipassigments.controller';

@Module({
  controllers: [MembershipassigmentsController],
  providers: [MembershipassigmentsService],
})
export class MembershipassigmentsModule {}
