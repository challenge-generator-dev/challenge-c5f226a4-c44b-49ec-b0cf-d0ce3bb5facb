export interface CatalogUnavailableErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'El catálogo de productos no está disponible temporalmente.';

function isCauseOptions(value: unknown): value is CatalogUnavailableErrorOptions {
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
 * Indica que el catálogo no pudo consultarse por una indisponibilidad
 * temporal. El adaptador HTTP decide el estado y el cuerpo público.
 */
export class CatalogUnavailableError extends Error {
  public readonly cause?: unknown;

  constructor(message?: string, options?: CatalogUnavailableErrorOptions);
  constructor(message?: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(messageOrCause?: unknown, causeOrOptions?: unknown) {
    const hasMessage = typeof messageOrCause === 'string' && messageOrCause.trim().length > 0;
    const message = hasMessage ? messageOrCause : DEFAULT_MESSAGE;

    super(message);

    this.name = 'CatalogUnavailableError';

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