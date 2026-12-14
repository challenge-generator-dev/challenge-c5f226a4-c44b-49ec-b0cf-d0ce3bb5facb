// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CatalogUnavailableError } from '../../domain/errors/catalog-unavailable.error';
import type { Product } from '../../domain/models/product';
import type { ProductReader } from '../../domain/ports/product-reader.port';

const FALLBACK_MESSAGE = 'No fue posible consultar el catalogo de productos.';
const READER_METHODS = [
  'findAll',
  'listProducts',
  'readAll',
  'getAll',
  'getProducts',
  'read',
  'list'
];

type ErrorWithCause = Error & { cause?: unknown };

function createErrorWithCause<T extends Error>(
  errorType: unknown,
  fallbackMessage: string,
  cause: unknown
): T {
  const ErrorConstructor = errorType as new (...args: unknown[]) => T;
  let error: T;

  try {
    error = new ErrorConstructor();
  } catch {
    error = new ErrorConstructor(fallbackMessage, { cause });
  }

  if (!error.message) {
    error.message = fallbackMessage;
  }

  if ((error as ErrorWithCause).cause !== cause) {
    Object.defineProperty(error, 'cause', {
      configurable: true,
      enumerable: false,
      value: cause,
      writable: true
    });
  }

  return error;
}

export class ProductCatalogService {
  constructor(private readonly productReader: ProductReader) {}

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  private async readCatalog(): Promise<Product[]> {
    throw new Error('TODO(reto): readCatalog');
  }
}