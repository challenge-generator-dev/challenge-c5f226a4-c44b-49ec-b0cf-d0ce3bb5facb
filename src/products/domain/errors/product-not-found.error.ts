export interface ProductNotFoundContext {
  readonly productId: string;
  readonly operation?: string;
}

/**
 * Error de dominio que señala que la operación solicitada no puede completarse
 * porque el producto no existe en el catálogo.
 *
 * Se lanza desde los casos de uso y nunca expone detalles de infraestructura:
 * los adaptadores HTTP lo traducen a una respuesta 404 con el contrato
 * HttpErrorResponse sin filtrar stack traces ni causas técnicas.
 */
export class ProductNotFoundError extends Error {
  public readonly code = 'PRODUCT_NOT_FOUND';
  public readonly productId: string;
  public readonly operation: string;

  constructor(productId: string, operation = 'find product') {
    super(`No existe un producto con el identificador "${productId}".`);
    this.name = 'ProductNotFoundError';
    this.productId = productId;
    this.operation = operation;
    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, ProductNotFoundError);
    }
  }

  static forId(productId: string, operation?: string): ProductNotFoundError {
    return new ProductNotFoundError(productId, operation);
  }

  static fromContext(context: ProductNotFoundContext): ProductNotFoundError {
    return new ProductNotFoundError(context.productId, context.operation);
  }

  toJSON(): { code: string; message: string; productId: string } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

export function isProductNotFoundError(value: unknown): value is ProductNotFoundError {
  return value instanceof ProductNotFoundError;
}