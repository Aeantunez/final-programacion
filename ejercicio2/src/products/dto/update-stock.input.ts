import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, Min } from 'class-validator';

// Datos de entrada para actualizar (reemplazar) el stock de un producto existente.
@InputType()
export class UpdateStockInput {
  @Field(() => Int)
  @IsInt()
  id: number;

  @Field(() => Int)
  @IsInt()
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}
