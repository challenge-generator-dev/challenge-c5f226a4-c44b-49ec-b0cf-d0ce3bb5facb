export interface ErrorLogContext {
  readonly operation?: string;
  readonly [key: string]: unknown;
}

export type ErrorLogContextInput = ErrorLogContext | string;

/**
 * Puerto de salida para registrar fallos de aplicación e infraestructura.
 * La implementación decide el destino y el formato sin filtrar datos sensibles.
 */
export interface ErrorLogger {
  log(error: unknown, context?: ErrorLogContextInput): void;
}

export function isErrorLogger(value: unknown): value is ErrorLogger {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return typeof candidate.log === 'function';
}

export function describeLoggedError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return 'Unknown application error';
}