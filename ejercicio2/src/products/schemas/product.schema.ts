import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

// Documento de MongoDB. Guardamos un "id" numérico propio (además del _id de Mongo)
// porque el modelo del enunciado pide id: number.
// { id: false } desactiva el virtual "id" que Mongoose agrega por defecto, para que no choque.
@Schema({ collection: 'products', id: false, versionKey: false })
export class ProductDocument {
  @Prop({ required: true, unique: true })
  id: number;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, min: 0 })
  stock: number;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
