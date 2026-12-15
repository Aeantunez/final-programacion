import { Field, Float, InputType, Int } from '@nestjs/graphql';
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

// Datos de entrada para registrar un producto. Las validaciones las aplica el ValidationPipe.
@InputType()
export class CreateProductInput {
  @Field()
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  name: string;

  @Field(() => Float)
  @IsNumber()
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @Field(() => Int)
  @IsInt()
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}
