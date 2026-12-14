// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductStorageError } from '../../domain/errors/product-storage.error';
import { Product } from '../../domain/models/product';
import type { ProductReader } from '../../domain/ports/product-reader.port';
import type { ProductStore } from '../../domain/ports/product-store.port';

const FALLBACK_MESSAGE = 'No fue posible leer el almacenamiento de productos.';
const PREFERRED_READ_METHODS: readonly string[] = [
  'findAll',
  'read',
  'readAll',
  'readProducts',
  'listProducts',
  'getAll',
  'getProducts',
  'getSnapshot',
  'snapshot',
  'list',
  'load',
  'getItems'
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

export class InMemoryProductRepository implements ProductReader {
  constructor(private readonly productStore: ProductStore) {}

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  private async readSnapshot(): Promise<readonly Product[]> {
    throw new Error('TODO(reto): readSnapshot');
  }

  private resolveReadMethods(store: Record<string, unknown>): string[] {
    throw new Error('TODO(reto): resolveReadMethods');
  }

  private isReadMethod(methodName: string): boolean {
    throw new Error('TODO(reto): isReadMethod');
  }

  private readDirectCollection(
    store: Record<string, unknown>
  ): readonly Product[] | undefined {
    throw new Error('TODO(reto): readDirectCollection');
  }

  private copyProduct(product: Product): Product {
    throw new Error('TODO(reto): copyProduct');
  }
}