import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CustomerService } from '@/customer/customer.service';
import { DoctorService } from '@/doctor/doctor.service';
import { CreateScheduleInput, UpdateScheduleInput, ScheduleFilterInput } from './schedule.input';
import { Schedule } from './schedule.model';

@Injectable()
export class ScheduleService {
  constructor(
    private prisma: PrismaService,
    private customerService: CustomerService,
    private doctorService: DoctorService,
  ) {}

  async createSchedule(input: CreateScheduleInput): Promise<Schedule> {
    /*
     * Validate customer exists
     * Validate doctor exists
     * Validate that the doctor is not already scheduled at the given time
     */

    const customer = await this.customerService.customer(input.customerId);
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    const doctor = await this.doctorService.doctor(input.doctorId);
    if (!doctor) {
      throw new NotFoundException('Doctor not found');
    }

    const scheduledAt = new Date(input.scheduledAt);
    const existingSchedule = await this.prisma.schedule.findFirst({
      where: {
        doctorId: input.doctorId,
        scheduledAt: scheduledAt,
      },
    });

    if (existingSchedule) {
      throw new BadRequestException('Doctor is already scheduled at this time');
    }

    return this.prisma.schedule.create({
      data: {
        objective: input.objective,
        customerId: input.customerId,
        doctorId: input.doctorId,
        scheduledAt,
      },
      include: {
        customer: true,
        doctor: true,
      },
    });
  }

  async updateSchedule(input: UpdateScheduleInput): Promise<Schedule> {
    const schedule = await this.prisma.schedule.findUnique({
      where: { id: input.id },
    });

    if (!schedule) {
      throw new NotFoundException('Schedule not found');
    }

    // If updating scheduledAt, check for conflicts
    if (input.scheduledAt) {
      const newScheduledAt = new Date(input.scheduledAt);
      const existingSchedule = await this.prisma.schedule.findFirst({
        where: {
          id: { not: input.id },
          doctorId: schedule.doctorId,
          scheduledAt: newScheduledAt,
        },
      });

      if (existingSchedule) {
        throw new BadRequestException('Doctor is already scheduled at this time');
      }
    }

    return this.prisma.schedule.update({
      where: { id: input.id },
      data: {
        ...(input.objective && { objective: input.objective }),
        ...(input.scheduledAt && { scheduledAt: new Date(input.scheduledAt) }),
      },
      include: {
        customer: true,
        doctor: true,
      },
    });
  }

  async schedule(id: string): Promise<Schedule | null> {
    return this.prisma.schedule.findUnique({
      where: { id },
      include: {
        customer: true,
        doctor: true,
      },
    });
  }

  async schedules(
    filter?: ScheduleFilterInput,
    page = 1,
    pageSize = 10,
  ): Promise<{
    nodes: Schedule[];
    total: number;
    page: number;
    pageSize: number;
  }> {
    const skip = (page - 1) * pageSize;
    const where: any = {};

    if (filter?.customerId) {
      where.customerId = filter.customerId;
    }

    if (filter?.doctorId) {
      where.doctorId = filter.doctorId;
    }

    const [nodes, total] = await Promise.all([
      this.prisma.schedule.findMany({
        where,
        skip,
        take: pageSize,
        include: {
          customer: true,
          doctor: true,
        },
        orderBy: { scheduledAt: 'asc' },
      }),
      this.prisma.schedule.count({ where }),
    ]);

    return {
      nodes,
      total,
      page,
      pageSize,
    };
  }

  async deleteSchedule(id: string): Promise<Schedule> {
    const schedule = await this.prisma.schedule.findUnique({
      where: { id },
    });

    if (!schedule) {
      throw new NotFoundException('Schedule not found');
    }

    return this.prisma.schedule.delete({
      where: { id },
      include: {
        customer: true,
        doctor: true,
      },
    });
  }
}
