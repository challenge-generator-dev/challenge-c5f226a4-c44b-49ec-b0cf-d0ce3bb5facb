export interface ProductResponseMappingErrorOptions {
  cause?: unknown;
  productId?: string;
  fields?: Record<string, string>;
}

/**
 * Error interno que señala que una entidad válida de dominio no pudo
 * transformarse al contrato público de respuesta. La causa original queda
 * disponible para observabilidad, pero no forma parte del cuerpo HTTP.
 */
export class ProductResponseMappingError extends Error {
  public readonly code = 'PRODUCT_RESPONSE_MAPPING_ERROR';
  public readonly statusCode = 500;
  public readonly status = 500;
  public readonly httpStatus = 500;
  public readonly productId?: string;
  public readonly fields?: Record<string, string>;

  constructor(message?: string, options?: ProductResponseMappingErrorOptions);
  constructor(message: string, cause: unknown);
  constructor(
    message = 'No fue posible construir la respuesta del producto.',
    optionsOrCause: ProductResponseMappingErrorOptions | unknown = {}
  ) {
    const options = ProductResponseMappingError.resolveOptions(optionsOrCause);

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'ProductResponseMappingError';
    this.productId = options.productId?.trim() || undefined;
    this.fields =
      options.fields === undefined ? undefined : { ...options.fields };

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, new.target);
    }
  }

  private static resolveOptions(
    value: ProductResponseMappingErrorOptions | unknown
  ): ProductResponseMappingErrorOptions {
    if (typeof value !== 'object' || value === null) {
      return value === undefined ? {} : { cause: value };
    }

    const candidate = value as Record<string, unknown>;
    const isOptions =
      'cause' in candidate || 'productId' in candidate || 'fields' in candidate;

    if (!isOptions) {
      return { cause: value };
    }

    return {
      cause: candidate.cause,
      productId:
        typeof candidate.productId === 'string' ? candidate.productId : undefined,
      fields: ProductResponseMappingError.resolveFields(candidate.fields)
    };
  }

  private static resolveFields(value: unknown): Record<string, string> | undefined {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      return undefined;
    }

    const entries = Object.entries(value).filter(
      (entry): entry is [string, string] => typeof entry[1] === 'string'
    );

    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      productId: this.productId,
      fields: this.fields === undefined ? undefined : { ...this.fields }
    };
  }
}