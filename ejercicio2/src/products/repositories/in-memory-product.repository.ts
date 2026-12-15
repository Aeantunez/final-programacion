import { Injectable } from '@nestjs/common';
import { Product } from '../models/product.model.js';
import { NewProduct, ProductRepository } from './product.repository.js';

// Implementación en memoria: sirve para probar sin tener MongoDB instalado.
// Los datos se pierden al reiniciar el servidor.
@Injectable()
export class InMemoryProductRepository extends ProductRepository {
  private products: Product[] = [
    { id: 1, name: 'Teclado mecánico', price: 45000, stock: 10 },
    { id: 2, name: 'Mouse inalámbrico', price: 18000, stock: 0 },
    { id: 3, name: 'Monitor 24"', price: 210000, stock: 4 },
  ];
  private nextId = 4;

  async findAll(): Promise<Product[]> {
    return [...this.products];
  }

  async findById(id: number): Promise<Product | null> {
    return this.products.find((p) => p.id === id) ?? null;
  }

  async create(data: NewProduct): Promise<Product> {
    const product: Product = { id: this.nextId++, ...data };
    this.products.push(product);
    return product;
  }

  async updateStock(id: number, stock: number): Promise<Product | null> {
    const product = this.products.find((p) => p.id === id);
    if (!product) return null;
    product.stock = stock;
    return product;
  }
}
