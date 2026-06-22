import { InputType, Field } from '@nestjs/graphql';
import { MinLength, IsUUID, IsISO8601, IsOptional } from 'class-validator';

@InputType()
export class CreateScheduleInput {
  @Field()
  @MinLength(1)
  objective: string;

  @Field()
  @IsUUID()
  customerId: string;

  @Field()
  @IsUUID()
  doctorId: string;

  @Field()
  @IsISO8601()
  scheduledAt: string;
}

@InputType()
export class UpdateScheduleInput {
  @Field()
  id: string;

  @Field({ nullable: true })
  @IsOptional()
  @MinLength(1)
  objective?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsISO8601()
  scheduledAt?: string;
}

@InputType()
export class ScheduleFilterInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsUUID()
  customerId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsUUID()
  doctorId?: string;
}
