import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsResolver } from './products.resolver.js';
import { ProductsService } from './products.service.js';
import { ProductRepository } from './repositories/product.repository.js';
import { InMemoryProductRepository } from './repositories/in-memory-product.repository.js';
import { MongoProductRepository } from './repositories/mongo-product.repository.js';
import { ProductDocument, ProductSchema } from './schemas/product.schema.js';
import { useMongo } from '../config.js';

@Module({
  imports: useMongo
    ? [MongooseModule.forFeature([{ name: ProductDocument.name, schema: ProductSchema }])]
    : [],
  providers: [
    ProductsResolver,
    ProductsService,
    // Acá se decide qué implementación del Repository se inyecta.
    // El Service no cambia: solo cambia esta línea.
    {
      provide: ProductRepository,
      useClass: useMongo ? MongoProductRepository : InMemoryProductRepository,
    },
  ],
})
export class ProductsModule {}
