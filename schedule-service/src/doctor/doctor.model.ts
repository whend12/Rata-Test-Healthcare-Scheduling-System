import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Doctor {
  @Field()
  id: string;

  @Field()
  name: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class DoctorConnection {
  @Field(() => [Doctor])
  nodes: Doctor[];

  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  pageSize: number;
}
