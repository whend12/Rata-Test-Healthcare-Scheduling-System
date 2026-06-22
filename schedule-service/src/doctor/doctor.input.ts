import { InputType, Field } from '@nestjs/graphql';
import { MinLength, IsOptional } from 'class-validator';

@InputType()
export class CreateDoctorInput {
  @Field()
  @MinLength(1)
  name: string;
}

@InputType()
export class UpdateDoctorInput {
  @Field()
  id: string;

  @Field({ nullable: true })
  @IsOptional()
  @MinLength(1)
  name?: string;
}
