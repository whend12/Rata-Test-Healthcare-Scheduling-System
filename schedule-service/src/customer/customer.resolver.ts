import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { Customer, CustomerConnection } from './customer.model';
import { CreateCustomerInput, UpdateCustomerInput } from './customer.input';
import { AuthGuard } from '@/auth/auth.guard';

@Resolver()
@UseGuards(AuthGuard)
export class CustomerResolver {
  constructor(private customerService: CustomerService) {}

  @Mutation(() => Customer)
  async createCustomer(@Args('input') input: CreateCustomerInput): Promise<Customer> {
    return this.customerService.createCustomer(input);
  }

  @Mutation(() => Customer)
  async updateCustomer(@Args('input') input: UpdateCustomerInput): Promise<Customer> {
    return this.customerService.updateCustomer(input);
  }

  @Mutation(() => Customer)
  async deleteCustomer(@Args('id') id: string): Promise<Customer> {
    return this.customerService.deleteCustomer(id);
  }

  @Query(() => Customer, { nullable: true })
  async customer(@Args('id') id: string): Promise<Customer | null> {
    return this.customerService.customer(id);
  }

  @Query(() => CustomerConnection)
  async customers(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('pageSize', { type: () => Int, defaultValue: 10 }) pageSize: number,
  ): Promise<CustomerConnection> {
    return this.customerService.customers(page, pageSize);
  }
}
