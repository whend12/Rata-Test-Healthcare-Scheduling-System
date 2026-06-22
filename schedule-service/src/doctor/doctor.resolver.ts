import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { Doctor, DoctorConnection } from './doctor.model';
import { CreateDoctorInput, UpdateDoctorInput } from './doctor.input';
import { AuthGuard } from '@/auth/auth.guard';

@Resolver()
@UseGuards(AuthGuard)
export class DoctorResolver {
  constructor(private doctorService: DoctorService) {}

  @Mutation(() => Doctor)
  async createDoctor(@Args('input') input: CreateDoctorInput): Promise<Doctor> {
    return this.doctorService.createDoctor(input);
  }

  @Mutation(() => Doctor)
  async updateDoctor(@Args('input') input: UpdateDoctorInput): Promise<Doctor> {
    return this.doctorService.updateDoctor(input);
  }

  @Mutation(() => Doctor)
  async deleteDoctor(@Args('id') id: string): Promise<Doctor> {
    return this.doctorService.deleteDoctor(id);
  }

  @Query(() => Doctor, { nullable: true })
  async doctor(@Args('id') id: string): Promise<Doctor | null> {
    return this.doctorService.doctor(id);
  }

  @Query(() => DoctorConnection)
  async doctors(
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('pageSize', { type: () => Int, defaultValue: 10 }) pageSize: number,
  ): Promise<DoctorConnection> {
    return this.doctorService.doctors(page, pageSize);
  }
}
