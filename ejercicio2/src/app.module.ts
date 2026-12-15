import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { MongooseModule } from '@nestjs/mongoose';
import { MONGODB_URI, useMongo } from './config.js';
import { ProductsModule } from './products/products.module.js';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true, // code-first: genera el schema a partir de las clases
      graphiql: true, // interfaz para probar consultas en http://localhost:3000/graphql
    }),
    ...(useMongo ? [MongooseModule.forRoot(MONGODB_URI)] : []),
    ProductsModule,
  ],
})
export class AppModule {}
