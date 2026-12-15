import { registerEnumType } from '@nestjs/graphql';

/**
 * PATRÓN STRATEGY - políticas de descuento
 * Cada política es una clase con el mismo método apply(). El Service elige la
 * estrategia según la política pedida y no necesita if/else por cada descuento.
 * Para agregar una política nueva (ej. 2x1) se crea otra clase y se registra en el
 * mapa, sin modificar el Service (principio abierto/cerrado).
 */
export interface DiscountStrategy {
  apply(price: number): number;
}

export class NoDiscountStrategy implements DiscountStrategy {
  apply(price: number): number {
    return price;
  }
}

export class PercentageDiscountStrategy implements DiscountStrategy {
  constructor(private readonly percentage: number) {}

  apply(price: number): number {
    return Math.round(price * (1 - this.percentage / 100) * 100) / 100;
  }
}

export enum DiscountPolicy {
  NONE = 'NONE',
  TEN_PERCENT = 'TEN_PERCENT',
  TWENTY_PERCENT = 'TWENTY_PERCENT',
}

registerEnumType(DiscountPolicy, { name: 'DiscountPolicy' });

// Mapa política -> estrategia (selección de la estrategia en tiempo de ejecución)
export const DISCOUNT_STRATEGIES: Record<DiscountPolicy, DiscountStrategy> = {
  [DiscountPolicy.NONE]: new NoDiscountStrategy(),
  [DiscountPolicy.TEN_PERCENT]: new PercentageDiscountStrategy(10),
  [DiscountPolicy.TWENTY_PERCENT]: new PercentageDiscountStrategy(20),
};
