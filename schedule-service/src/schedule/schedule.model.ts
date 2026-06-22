import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Customer } from '@/customer/customer.model';
import { Doctor } from '@/doctor/doctor.model';

@ObjectType()
export class Schedule {
  @Field()
  id: string;

  @Field()
  objective: string;

  @Field()
  customerId: string;

  @Field()
  doctorId: string;

  @Field()
  scheduledAt: Date;

  @Field(() => Customer, { nullable: true })
  customer?: Customer;

  @Field(() => Doctor, { nullable: true })
  doctor?: Doctor;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class ScheduleConnection {
  @Field(() => [Schedule])
  nodes: Schedule[];

  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  pageSize: number;
}
