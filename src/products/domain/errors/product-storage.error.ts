export interface ProductStorageErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'No fue posible acceder al almacenamiento de productos.';

function isCauseOptions(value: unknown): value is ProductStorageErrorOptions {
  if (typeof value !== 'object' || value === null || value instanceof Error) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && 'cause' in value;
}

function resolveCause(value: unknown): unknown {
  return isCauseOptions(value) ? value.cause : value;
}

/**
 * Encapsula una falla de persistencia sin exponer detalles técnicos del
 * mecanismo de almacenamiento a las capas externas.
 */
export class ProductStorageError extends Error {
  public readonly cause?: unknown;

  constructor(message?: string, options?: ProductStorageErrorOptions);
  constructor(message?: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(messageOrCause?: unknown, causeOrOptions?: unknown) {
    const hasMessage = typeof messageOrCause === 'string' && messageOrCause.trim().length > 0;
    const message = hasMessage ? messageOrCause : DEFAULT_MESSAGE;

    super(message);

    this.name = 'ProductStorageError';

    if (typeof messageOrCause === 'string') {
      this.cause = resolveCause(causeOrOptions);
    } else if (messageOrCause !== undefined) {
      this.cause = messageOrCause;
    } else {
      this.cause = resolveCause(causeOrOptions);
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}