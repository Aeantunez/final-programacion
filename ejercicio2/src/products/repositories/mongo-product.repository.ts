import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from '../models/product.model.js';
import { ProductDocument } from '../schemas/product.schema.js';
import { NewProduct, ProductRepository } from './product.repository.js';

// Implementación con MongoDB (Mongoose). Es la única clase que conoce a Mongo.
@Injectable()
export class MongoProductRepository extends ProductRepository {
  constructor(
    @InjectModel(ProductDocument.name)
    private readonly model: Model<ProductDocument>,
  ) {
    super();
  }

  // Convierte el documento de Mongo al modelo de dominio (sin _id)
  private toProduct(doc: ProductDocument): Product {
    return { id: doc.id, name: doc.name, price: doc.price, stock: doc.stock };
  }

  async findAll(): Promise<Product[]> {
    const docs = await this.model.find().sort({ id: 1 }).lean();
    return docs.map((d) => this.toProduct(d));
  }

  async findById(id: number): Promise<Product | null> {
    const doc = await this.model.findOne({ id }).lean();
    return doc ? this.toProduct(doc) : null;
  }

  async create(data: NewProduct): Promise<Product> {
    // id autoincremental: el mayor id existente + 1
    const last = await this.model.findOne().sort({ id: -1 }).lean();
    const id = last ? last.id + 1 : 1;
    const doc = await this.model.create({ id, ...data });
    return this.toProduct(doc);
  }

  async updateStock(id: number, stock: number): Promise<Product | null> {
    const doc = await this.model
      .findOneAndUpdate({ id }, { stock }, { returnDocument: 'after' })
      .lean();
    return doc ? this.toProduct(doc) : null;
  }
}
