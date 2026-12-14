import { Product } from '../models/product';

export type ProductStoreSnapshot = readonly Product[];
export type ProductStoreLookup = Product | null | undefined;

/**
 * Puerto de persistencia compartido por los adaptadores de lectura y escritura.
 * Expone instantáneas para evitar que un consumidor mute el estado interno.
 */
export interface ProductStore {
  findAll(): Promise<ProductStoreSnapshot>;
  findById(id: string): Promise<ProductStoreLookup>;
  findBySku(sku: string): Promise<ProductStoreLookup>;
  save(product: Product): Promise<void>;
  delete(id: string): Promise<boolean | void>;
}

export function isProductStore(value: unknown): value is ProductStore {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.findAll === 'function' &&
    typeof candidate.findById === 'function' &&
    typeof candidate.findBySku === 'function' &&
    typeof candidate.save === 'function' &&
    typeof candidate.delete === 'function'
  );
}