export interface ProductCreateDataProps {
  name: string;
  sku: string;
  price: number;
  description?: string;
}

export class ProductCreateData {
  public name: string;
  public sku: string;
  public price: number;
  public description?: string;

  constructor(props: ProductCreateDataProps);
  constructor(name: string, sku: string, price: number, description?: string);
  constructor(
    nameOrProps: string | ProductCreateDataProps,
    sku?: string,
    price?: number,
    description?: string
  ) {
    if (typeof nameOrProps === 'string') {
      this.name = nameOrProps;
      this.sku = sku ?? '';
      this.price = price ?? 0;
      this.description = description;
      return;
    }

    this.name = nameOrProps.name;
    this.sku = nameOrProps.sku;
    this.price = nameOrProps.price;
    this.description = nameOrProps.description;
  }

  static from(props: ProductCreateDataProps): ProductCreateData {
    return new ProductCreateData(props);
  }
}

export type CreateProductData = ProductCreateData;
export type ProductCreateInput = ProductCreateData;

export function isProductCreateData(value: unknown): value is ProductCreateData {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    typeof candidate.sku === 'string' &&
    typeof candidate.price === 'number' &&
    (candidate.description === undefined || typeof candidate.description === 'string')
  );
}