import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

// Tipo GraphQL "Product" (enfoque code-first: el schema se genera desde esta clase)
@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field(() => Int)
  stock: number;
}
