import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, MinLength, IsOptional } from 'class-validator';

@InputType()
export class CreateCustomerInput {
  @Field()
  @MinLength(1)
  name: string;

  @Field()
  @IsEmail()
  email: string;
}

@InputType()
export class UpdateCustomerInput {
  @Field()
  id: string;

  @Field({ nullable: true })
  @IsOptional()
  @MinLength(1)
  name?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEmail()
  email?: string;
}
