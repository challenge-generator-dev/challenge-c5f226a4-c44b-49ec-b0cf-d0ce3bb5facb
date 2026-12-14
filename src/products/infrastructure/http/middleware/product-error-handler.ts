import type { ErrorRequestHandler, NextFunction, Request, Response } from 'express';
import { CatalogUnavailableError } from '../../../domain/errors/catalog-unavailable.error';
import { DuplicateProductError } from '../../../domain/errors/duplicate-product.error';
import { DuplicateSkuError } from '../../../domain/errors/duplicate-sku.error';
import { ProductNotFoundError } from '../../../domain/errors/product-not-found.error';
import { ProductResponseMappingError } from '../../../domain/errors/product-response-mapping.error';
import { ProductStorageError } from '../../../domain/errors/product-storage.error';
import { ProductValidationError } from '../../../domain/errors/product-validation.error';
import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import type { ErrorLogger } from '../../../domain/ports/error-logger.port';

interface ResolvedHttpError {
  status: number;
  code: string;
  message: string;
  fields?: Record<string, string>;
}

export interface ProductErrorHandlerOptions {
  logger?: ErrorLogger;
}

type ErrorLoggerMethod = (error: unknown, context: Record<string, unknown>) => unknown;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readString(value: unknown, key: string): string | undefined {
  if (!isRecord(value)) {
    return undefined;
  }

  const candidate = value[key];
  return typeof candidate === 'string' && candidate.trim() !== '' ? candidate.trim() : undefined;
}

function hasErrorName(error: unknown, expectedName: string): boolean {
  return error instanceof Error
    ? error.name === expectedName
    : readString(error, 'name') === expectedName;
}

function readStringFields(error: unknown): Record<string, string> | undefined {
  if (!isRecord(error)) {
    return undefined;
  }

  const containers = [error.fields, error.details, error.errors];

  for (const container of containers) {
    if (!isRecord(container)) {
      continue;
    }

    const fields: Record<string, string> = {};

    for (const [key, value] of Object.entries(container)) {
      if (typeof value === 'string') {
        fields[key] = value;
      }
    }

    if (Object.keys(fields).length > 0) {
      return fields;
    }
  }

  return undefined;
}

function publicCode(error: unknown, fallback: string): string {
  return readString(error, 'code') ?? readString(error, 'errorCode') ?? fallback;
}

function domainMessage(error: unknown, fallback: string): string {
  const message = error instanceof Error ? error.message.trim() : readString(error, 'message');
  return message !== undefined && message !== '' ? message : fallback;
}

function resolveHttpError(error: unknown): ResolvedHttpError {
  if (
    error instanceof ProductValidationError ||
    hasErrorName(error, 'ProductValidationError')
  ) {
    return {
      status: 400,
      code: publicCode(error, 'PRODUCT_VALIDATION_ERROR'),
      message: domainMessage(error, 'Los datos del producto no son validos.'),
      fields: readStringFields(error)
    };
  }

  if (error instanceof DuplicateSkuError || hasErrorName(error, 'DuplicateSkuError')) {
    return {
      status: 409,
      code: publicCode(error, 'DUPLICATE_SKU'),
      message: domainMessage(error, 'Ya existe un producto con el SKU indicado.')
    };
  }

  if (
    error instanceof DuplicateProductError ||
    hasErrorName(error, 'DuplicateProductError')
  ) {
    return {
      status: 409,
      code: publicCode(error, 'DUPLICATE_PRODUCT'),
      message: domainMessage(error, 'El producto que intenta registrar ya existe.')
    };
  }

  if (error instanceof ProductNotFoundError || hasErrorName(error, 'ProductNotFoundError')) {
    return {
      status: 404,
      code: publicCode(error, 'PRODUCT_NOT_FOUND'),
      message: domainMessage(error, 'El producto solicitado no existe.')
    };
  }

  if (
    error instanceof CatalogUnavailableError ||
    hasErrorName(error, 'CatalogUnavailableError')
  ) {
    return {
      status: 503,
      code: publicCode(error, 'CATALOG_UNAVAILABLE'),
      message: 'El catalogo de productos no esta disponible en este momento.'
    };
  }

  if (error instanceof ProductStorageError || hasErrorName(error, 'ProductStorageError')) {
    return {
      status: 503,
      code: publicCode(error, 'PRODUCT_STORAGE_UNAVAILABLE'),
      message: 'El almacenamiento de productos no esta disponible en este momento.'
    };
  }

  if (
    error instanceof ProductResponseMappingError ||
    hasErrorName(error, 'ProductResponseMappingError')
  ) {
    return {
      status: 500,
      code: publicCode(error, 'PRODUCT_RESPONSE_MAPPING_ERROR'),
      message: 'No fue posible construir la respuesta del producto.'
    };
  }

  return {
    status: 500,
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Ocurrio un error interno al procesar la solicitud.'
  };
}

function unwrapLogger(loggerOrOptions?: ErrorLogger | ProductErrorHandlerOptions): ErrorLogger | undefined {
  if (loggerOrOptions === undefined) {
    return undefined;
  }

  if (isRecord(loggerOrOptions) && 'logger' in loggerOrOptions) {
    return (loggerOrOptions as ProductErrorHandlerOptions).logger;
  }

  return loggerOrOptions as ErrorLogger;
}

function notifyErrorLogger(
  logger: ErrorLogger | undefined,
  error: unknown,
  context: Record<string, unknown>
): void {
  if (logger === undefined) {
    return;
  }

  try {
    const candidate = logger as unknown as Record<string, unknown>;
    const methodNames = ['logError', 'error', 'log', 'write'];

    for (const methodName of methodNames) {
      const method = candidate[methodName];

      if (typeof method !== 'function') {
        continue;
      }

      const result = (method as ErrorLoggerMethod).call(logger, error, context);

      if (result instanceof Promise) {
        void result.catch(() => undefined);
      }

      return;
    }
  } catch {
    // Un fallo del logger nunca debe reemplazar la respuesta HTTP original.
  }
}

function buildLogContext(request: Request, resolution: ResolvedHttpError): Record<string, unknown> {
  return {
    method: request.method,
    path: request.originalUrl,
    status: resolution.status,
    code: resolution.code
  };
}

export function createProductErrorHandler(
  loggerOrOptions?: ErrorLogger | ProductErrorHandlerOptions
): ErrorRequestHandler {
  const logger = unwrapLogger(loggerOrOptions);

  return (
    error: unknown,
    request: Request,
    response: Response,
    next: NextFunction
  ): void => {
    if (response.headersSent) {
      next(error);
      return;
    }

    const resolution = resolveHttpError(error);

    notifyErrorLogger(logger, error, buildLogContext(request, resolution));

    const body = new HttpErrorResponse({
      code: resolution.code,
      message: resolution.message,
      ...(resolution.fields !== undefined ? { fields: resolution.fields } : {})
    });

    response.status(resolution.status).json(body);
  };
}

export const productErrorHandler: ErrorRequestHandler = createProductErrorHandler();
export const errorHandler: ErrorRequestHandler = productErrorHandler;
export const createErrorHandler = createProductErrorHandler;

export default productErrorHandler;