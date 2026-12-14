export interface DuplicateSkuErrorOptions {
  cause?: unknown;
  fields?: Record<string, string>;
}

/**
 * Conflicto de dominio producido cuando el SKU ya pertenece a otro producto.
 * Conserva el identificador y un detalle por campo para que la capa HTTP pueda
 * construir una respuesta consistente sin exponer información del almacenamiento.
 */
export class DuplicateSkuError extends Error {
  public readonly code = 'DUPLICATE_SKU';
  public readonly statusCode = 409;
  public readonly status = 409;
  public readonly httpStatus = 409;
  public readonly sku: string;
  public readonly fields: Record<string, string>;

  constructor(sku: string, message?: string, options?: DuplicateSkuErrorOptions);
  constructor(sku: string, options?: DuplicateSkuErrorOptions);
  constructor(
    sku: string,
    messageOrOptions: string | DuplicateSkuErrorOptions = {},
    additionalOptions: DuplicateSkuErrorOptions = {}
  ) {
    const options =
      typeof messageOrOptions === 'string' ? additionalOptions : messageOrOptions;
    const normalizedSku = sku.trim();
    const message =
      typeof messageOrOptions === 'string'
        ? messageOrOptions
        : normalizedSku.length > 0
          ? `El SKU "${normalizedSku}" ya se encuentra registrado.`
          : 'El SKU del producto ya se encuentra registrado.';

    super(message, options.cause === undefined ? undefined : { cause: options.cause });

    this.name = 'DuplicateSkuError';
    this.sku = normalizedSku;
    this.fields = {
      sku: 'Ya existe un producto registrado con este SKU.',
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
      sku: this.sku,
      fields: { ...this.fields }
    };
  }
}