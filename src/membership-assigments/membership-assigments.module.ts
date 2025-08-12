import { Module } from '@nestjs/common';
import { MembershipassigmentsService } from './membership-assigments.service';
import { MembershipassigmentsController } from './membership-assigments.controller';
import { PrismaModule } from 'src/shared/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [MembershipassigmentsController],
  providers: [
    MembershipassigmentsService, 
    // {provide: APP_GUARD, useClass: AuthGuard}
  ],
})
export class MembershipassigmentsModule {}
