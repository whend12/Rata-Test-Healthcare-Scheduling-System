import { Module } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { ScheduleResolver } from './schedule.resolver';
import { PrismaModule } from '@/prisma/prisma.module';
import { CustomerModule } from '@/customer/customer.module';
import { DoctorModule } from '@/doctor/doctor.module';
import { AuthModule } from '@/auth/auth.module';

@Module({
  imports: [PrismaModule, CustomerModule, DoctorModule, AuthModule],
  providers: [ScheduleService, ScheduleResolver],
  exports: [ScheduleService],
})
export class ScheduleModule {}
