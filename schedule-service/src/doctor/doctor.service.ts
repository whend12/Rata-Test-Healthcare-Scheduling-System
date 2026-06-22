import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateDoctorInput, UpdateDoctorInput } from './doctor.input';
import { Doctor } from './doctor.model';

@Injectable()
export class DoctorService {
  constructor(private prisma: PrismaService) {}

  async createDoctor(input: CreateDoctorInput): Promise<Doctor> {
    return this.prisma.doctor.create({
      data: {
        name: input.name,
      },
    });
  }

  async updateDoctor(input: UpdateDoctorInput): Promise<Doctor> {
    return this.prisma.doctor.update({
      where: { id: input.id },
      data: {
        ...(input.name && { name: input.name }),
      },
    });
  }

  async doctor(id: string): Promise<Doctor | null> {
    return this.prisma.doctor.findUnique({
      where: { id },
    });
  }

  async doctors(
    page = 1,
    pageSize = 10,
  ): Promise<{
    nodes: Doctor[];
    total: number;
    page: number;
    pageSize: number;
  }> {
    const skip = (page - 1) * pageSize;
    const [nodes, total] = await Promise.all([
      this.prisma.doctor.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.doctor.count(),
    ]);

    return {
      nodes,
      total,
      page,
      pageSize,
    };
  }

  async deleteDoctor(id: string): Promise<Doctor> {
    return this.prisma.doctor.delete({
      where: { id },
    });
  }
}
