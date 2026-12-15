import { Args, Float, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateStockInput } from './dto/update-stock.input.js';
import { DiscountPolicy } from './discount/discount.strategy.js';
import { Product } from './models/product.model.js';
import { ProductsService } from './products.service.js';

// Resolver: recibe las operaciones GraphQL y delega en el Service (no tiene lógica).
@Resolver(() => Product)
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => [Product], { description: 'Lista todos los productos' })
  products() {
    return this.productsService.findAll();
  }

  @Query(() => Product, { description: 'Busca un producto por id' })
  product(@Args('id', { type: () => Int }) id: number) {
    return this.productsService.findOne(id);
  }

  @Mutation(() => Product, { description: 'Registra un producto nuevo' })
  createProduct(@Args('input') input: CreateProductInput) {
    return this.productsService.create(input);
  }

  @Mutation(() => Product, { description: 'Actualiza el stock de un producto' })
  updateStock(@Args('input') input: UpdateStockInput) {
    return this.productsService.updateStock(input.id, input.stock);
  }

  @Query(() => Float, { description: 'Precio de un producto aplicando una política de descuento (Strategy)' })
  priceWithDiscount(
    @Args('id', { type: () => Int }) id: number,
    @Args('policy', { type: () => DiscountPolicy, defaultValue: DiscountPolicy.NONE })
    policy: DiscountPolicy,
  ) {
    return this.productsService.priceWithDiscount(id, policy);
  }
}
