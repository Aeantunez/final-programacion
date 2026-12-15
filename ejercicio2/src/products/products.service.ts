import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input.js';
import { DISCOUNT_STRATEGIES, DiscountPolicy } from './discount/discount.strategy.js';
import { Product } from './models/product.model.js';
import { ProductRepository } from './repositories/product.repository.js';

// Lógica de negocio. No sabe dónde se guardan los datos: usa el ProductRepository.
@Injectable()
export class ProductsService {
  constructor(private readonly repository: ProductRepository) {}

  findAll(): Promise<Product[]> {
    return this.repository.findAll();
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new NotFoundException(`No existe el producto con id ${id}`);
    }
    return product;
  }

  async create(input: CreateProductInput): Promise<Product> {
    const name = input.name?.trim();
    if (!name) throw new BadRequestException('El nombre es obligatorio');
    this.validatePrice(input.price);
    this.validateStock(input.stock);
    return this.repository.create({ name, price: input.price, stock: input.stock });
  }

  async updateStock(id: number, stock: number): Promise<Product> {
    this.validateStock(stock);
    const product = await this.repository.updateStock(id, stock);
    if (!product) {
      throw new NotFoundException(`No existe el producto con id ${id}`);
    }
    return product;
  }

  // Patrón Strategy: el precio final depende de la estrategia elegida
  async priceWithDiscount(id: number, policy: DiscountPolicy): Promise<number> {
    const product = await this.findOne(id);
    return DISCOUNT_STRATEGIES[policy].apply(product.price);
  }

  // Validaciones de negocio (se repiten aquí aunque el DTO ya valide, para que el
  // Service sea seguro aunque lo llame otra parte del sistema que no sea GraphQL)
  private validatePrice(price: number) {
    if (price < 0) throw new BadRequestException('El precio no puede ser negativo');
  }

  private validateStock(stock: number) {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new BadRequestException('El stock debe ser un entero mayor o igual a cero');
    }
  }
}
