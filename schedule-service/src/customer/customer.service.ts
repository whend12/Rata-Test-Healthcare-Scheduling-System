import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateCustomerInput, UpdateCustomerInput } from './customer.input';
import { Customer } from './customer.model';

@Injectable()
export class CustomerService {
  constructor(private prisma: PrismaService) {}

  async createCustomer(input: CreateCustomerInput): Promise<Customer> {
    return this.prisma.customer.create({
      data: {
        name: input.name,
        email: input.email,
      },
    });
  }

  async updateCustomer(input: UpdateCustomerInput): Promise<Customer> {
    return this.prisma.customer.update({
      where: { id: input.id },
      data: {
        ...(input.name && { name: input.name }),
        ...(input.email && { email: input.email }),
      },
    });
  }

  async customer(id: string): Promise<Customer | null> {
    return this.prisma.customer.findUnique({
      where: { id },
    });
  }

  async customers(
    page = 1,
    pageSize = 10,
  ): Promise<{
    nodes: Customer[];
    total: number;
    page: number;
    pageSize: number;
  }> {
    const skip = (page - 1) * pageSize;
    const [nodes, total] = await Promise.all([
      this.prisma.customer.findMany({
        skip,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.customer.count(),
    ]);

    return {
      nodes,
      total,
      page,
      pageSize,
    };
  }

  async deleteCustomer(id: string): Promise<Customer> {
    return this.prisma.customer.delete({
      where: { id },
    });
  }
}
