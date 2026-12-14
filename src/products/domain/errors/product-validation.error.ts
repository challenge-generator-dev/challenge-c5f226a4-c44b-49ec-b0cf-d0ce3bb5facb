export type ProductValidationFields = Record<string, string>;

export interface ProductValidationErrorOptions {
  cause?: unknown;
}

const DEFAULT_MESSAGE = 'Los datos del producto no son válidos.';

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isFieldMap(value: unknown): value is ProductValidationFields {
  return (
    isPlainRecord(value) &&
    Object.values(value).every((fieldMessage) => typeof fieldMessage === 'string')
  );
}

function isCauseOptions(value: unknown): value is ProductValidationErrorOptions {
  return isPlainRecord(value) && 'cause' in value;
}

function copyFields(fields: ProductValidationFields): ProductValidationFields {
  const copy: ProductValidationFields = {};

  for (const [field, message] of Object.entries(fields)) {
    copy[field] = message;
  }

  return copy;
}

function resolveCause(value: unknown): unknown {
  return isCauseOptions(value) ? value.cause : value;
}

interface ResolvedValidationArguments {
  message: string;
  fields: ProductValidationFields;
  cause?: unknown;
}

/**
 * Resuelve las formas de construcción admitidas para que el error pueda
 * transportar tanto el mensaje general como el detalle por campo.
 */
function resolveArguments(args: readonly unknown[]): ResolvedValidationArguments {
  const [first, second, third] = args;
  let message = DEFAULT_MESSAGE;
  let fields: ProductValidationFields = {};
  let cause: unknown;

  if (typeof first === 'string') {
    if (first.trim().length > 0) {
      message = first;
    }

    if (isFieldMap(second)) {
      fields = copyFields(second);
      cause = resolveCause(third);
    } else {
      cause = resolveCause(second);

      if (third !== undefined) {
        cause = resolveCause(third);
      }
    }
  } else if (isFieldMap(first)) {
    fields = copyFields(first);

    if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    }

    cause = resolveCause(third);
  } else if (first === undefined) {
    if (isFieldMap(second)) {
      fields = copyFields(second);
    } else if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    } else {
      cause = resolveCause(second);
    }

    if (third !== undefined) {
      cause = resolveCause(third);
    }
  } else if (isCauseOptions(first)) {
    cause = first.cause;

    if (typeof second === 'string' && second.trim().length > 0) {
      message = second;
    }
  } else {
    cause = first;
  }

  return { message, fields, cause };
}

/**
 * Error de dominio para comandos de producto que no superan la validación.
 * Los campos inválidos se publican mediante el mapa fields.
 */
export class ProductValidationError extends Error {
  public readonly fields: ProductValidationFields;
  public readonly cause?: unknown;

  constructor(
    message?: string,
    fields?: ProductValidationFields,
    options?: ProductValidationErrorOptions
  );
  constructor(
    fields?: ProductValidationFields,
    message?: string,
    options?: ProductValidationErrorOptions
  );
  constructor(message?: string, options?: ProductValidationErrorOptions);
  constructor(message: string, fields: ProductValidationFields, cause?: unknown);
  constructor(fields: ProductValidationFields, message: string | undefined, cause?: unknown);
  constructor(cause?: unknown);
  constructor(...args: unknown[]) {
    const resolved = resolveArguments(args);

    super(resolved.message);

    this.name = 'ProductValidationError';
    this.fields = resolved.fields;
    this.cause = resolved.cause;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}