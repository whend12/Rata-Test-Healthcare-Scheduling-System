import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ScheduleService } from './schedule.service';
import { Schedule, ScheduleConnection } from './schedule.model';
import { CreateScheduleInput, UpdateScheduleInput, ScheduleFilterInput } from './schedule.input';
import { AuthGuard } from '@/auth/auth.guard';

@Resolver()
@UseGuards(AuthGuard)
export class ScheduleResolver {
  constructor(private scheduleService: ScheduleService) {}

  @Mutation(() => Schedule)
  async createSchedule(@Args('input') input: CreateScheduleInput): Promise<Schedule> {
    return this.scheduleService.createSchedule(input);
  }

  @Mutation(() => Schedule)
  async updateSchedule(@Args('input') input: UpdateScheduleInput): Promise<Schedule> {
    return this.scheduleService.updateSchedule(input);
  }

  @Mutation(() => Schedule)
  async deleteSchedule(@Args('id') id: string): Promise<Schedule> {
    return this.scheduleService.deleteSchedule(id);
  }

  @Query(() => Schedule, { nullable: true })
  async schedule(@Args('id') id: string): Promise<Schedule | null> {
    return this.scheduleService.schedule(id);
  }

  @Query(() => ScheduleConnection)
  async schedules(
    @Args('filter', { nullable: true }) filter?: ScheduleFilterInput,
    @Args('page', { type: () => Int, defaultValue: 1 }) page?: number,
    @Args('pageSize', { type: () => Int, defaultValue: 10 }) pageSize?: number,
  ): Promise<ScheduleConnection> {
    return this.scheduleService.schedules(filter, page, pageSize);
  }
}
