import { Product } from '../models/product.model.js';

export type NewProduct = Omit<Product, 'id'>;

/**
 * PATRÓN REPOSITORY
 * Contrato de acceso a datos. El Service depende de esta abstracción y no sabe
 * si los datos están en MongoDB o en memoria. Se usa una clase abstracta (y no una
 * interface) porque en TypeScript las interfaces no existen en ejecución, y Nest
 * necesita un "token" para inyectar la implementación concreta.
 */
export abstract class ProductRepository {
  abstract findAll(): Promise<Product[]>;
  abstract findById(id: number): Promise<Product | null>;
  abstract create(data: NewProduct): Promise<Product>;
  abstract updateStock(id: number, stock: number): Promise<Product | null>;
}
