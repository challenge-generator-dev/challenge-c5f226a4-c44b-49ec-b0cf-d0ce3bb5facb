export interface ProductProps {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
}

export class Product {
  public id: string;
  public name: string;
  public sku: string;
  public price: number;
  public description?: string;

  constructor(props: ProductProps);
  constructor(id: string, name: string, sku: string, price: number, description?: string);
  constructor(
    idOrProps: string | ProductProps,
    name?: string,
    sku?: string,
    price?: number,
    description?: string
  ) {
    if (typeof idOrProps === 'string') {
      this.id = idOrProps;
      this.name = name ?? '';
      this.sku = sku ?? '';
      this.price = price ?? 0;
      this.description = description;
      return;
    }

    this.id = idOrProps.id;
    this.name = idOrProps.name;
    this.sku = idOrProps.sku;
    this.price = idOrProps.price;
    this.description = idOrProps.description;
  }

  static from(props: ProductProps): Product {
    return new Product(props);
  }
}

export type ProductSnapshot = ProductProps;

export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.price === 'number' &&
    (candidate.description === undefined || typeof candidate.description === 'string')
  );
}