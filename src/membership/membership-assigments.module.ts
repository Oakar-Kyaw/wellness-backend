import { Module } from '@nestjs/common';
import { MembershipService } from './membership.service';
import { MembershipassigmentsController } from './membership.controller';
import { PrismaModule } from '../shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MembershipassigmentsController],
  providers: [
    MembershipService,
    // {provide: APP_GUARD, useClass: AuthGuard}
  ],
})
export class MembershipassigmentsModule {}
