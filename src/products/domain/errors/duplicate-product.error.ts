export interface DuplicateProductDescriptor {
  id?: string;
  sku?: string;
  name?: string;
}

export interface DuplicateProductErrorOptions {
  cause?: unknown;
  fields?: Record<string, string>;
}

/**
 * Conflicto de dominio para una alta que intenta registrar un producto ya
 * existente. El identificador puede provenir de una entidad parcial o de un
 * valor escalar, evitando acoplar el error a la implementación del almacén.
 */
export class DuplicateProductError extends Error {
  public readonly code = 'DUPLICATE_PRODUCT';
  public readonly statusCode = 409;
  public readonly status = 409;
  public readonly httpStatus = 409;
  public readonly identifier: string;
  public readonly productId?: string;
  public readonly sku?: string;
  public readonly fields: Record<string, string>;

  constructor(
    product?: string | DuplicateProductDescriptor,
    message?: string,
    options?: DuplicateProductErrorOptions
  );
  constructor(
    product?: string | DuplicateProductDescriptor,
    options?: DuplicateProductErrorOptions
  );
  constructor(
    product: string | DuplicateProductDescriptor = {},
    messageOrOptions: string | DuplicateProductErrorOptions = {},
    additionalOptions: DuplicateProductErrorOptions = {}
  ) {
    const descriptor: DuplicateProductDescriptor =
      typeof product === 'string' ? { id: product } : product;
    const options =
      typeof messageOrOptions === 'string' ? additionalOptions : messageOrOptions;
    const productId = descriptor.id?.trim() || undefined;
    const sku = descriptor.sku?.trim() || undefined;
    const productName = descriptor.name?.trim() || undefined;
    const identifier = productId ?? sku ?? productName ?? '';
    const defaultMessage =
      identifier.length > 0
        ? `El producto "${identifier}" ya se encuentra registrado.`
        : 'El producto ya se encuentra registrado.';
    const message =
      typeof messageOrOptions === 'string' ? messageOrOptions : defaultMessage;

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'DuplicateProductError';
    this.identifier = identifier;
    this.productId = productId;
    this.sku = sku;
    this.fields = {
      ...(sku !== undefined
        ? { sku: 'Ya existe un producto registrado con este SKU.' }
        : { product: 'El producto ya se encuentra registrado.' }),
      ...options.fields
    };

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      identifier: this.identifier,
      productId: this.productId,
      sku: this.sku,
      fields: { ...this.fields }
    };
  }
}