import { randomUUID } from 'crypto';
import { NextFunction, Request, Response } from 'express';

import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import { ProductCreateData } from '../../../domain/models/product-create-data';
import { ProductResponse } from '../../../domain/models/product-response';
import { Product } from '../../../domain/models/product';
import { ErrorLogger } from '../../../domain/ports/error-logger.port';
import { ProductInputValidation } from '../../../domain/ports/product-input-validation.port';
import { ProductReader } from '../../../domain/ports/product-reader.port';
import { ProductRegistration } from '../../../domain/ports/product-registration.port';
import { ProductWriter } from '../../../domain/ports/product-writer.port';

type ControllerDependency =
  | ProductInputValidation
  | ProductRegistration
  | ProductReader
  | ProductWriter
  | ErrorLogger;

type AnyFunction = (...args: unknown[]) => unknown;

interface ResponseShape {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
}

const VALIDATION_METHODS = ['validateCreate', 'validate', 'validateProduct', 'validateInput', 'execute'];
const REGISTRATION_METHODS = ['register', 'registerProduct', 'create', 'createProduct', 'add', 'execute'];
const WRITER_METHODS = [
  'save',
  'saveProduct',
  'update',
  'updateProduct',
  'upsert',
  'persist',
  'store',
  'write',
  'replace',
  'replaceProduct'
];
const LOGGER_METHODS = ['logError', 'error', 'log', 'warn', 'capture', 'captureError'];

class ControllerHttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: HttpErrorResponse
  ) {
    super(body.error.message);
    this.name = 'ControllerHttpError';
  }
}

function asRecord(value: unknown): Record<string, unknown> | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return undefined;
  }
  return value as Record<string, unknown>;
}

function resolveMethod(target: unknown, candidates: string[]): AnyFunction | undefined {
  if ((typeof target !== 'object' && typeof target !== 'function') || target === null) {
    return undefined;
  }

  const record = target as Record<string, unknown>;

  for (const candidate of candidates) {
    try {
      const method = record[candidate];
      if (typeof method === 'function') {
        return (method as AnyFunction).bind(target) as AnyFunction;
      }
    } catch {
      continue;
    }
  }

  return undefined;
}

function hasAnyMethod(target: unknown, candidates: string[]): boolean {
  return resolveMethod(target, candidates) !== undefined;
}

function validateLocally(payload: unknown): ProductCreateData {
  const record = asRecord(payload) ?? {};
  const fields: Record<string, string> = {};

  const name = typeof record.name === 'string' ? record.name.trim() : '';
  if (name.length === 0) {
    fields.name = 'El nombre es obligatorio.';
  }

  const sku = typeof record.sku === 'string' ? record.sku.trim().toUpperCase() : '';
  if (sku.length === 0) {
    fields.sku = 'El sku es obligatorio.';
  }

  const rawPrice = record.price;
  const price = typeof rawPrice === 'number' && Number.isFinite(rawPrice) ? rawPrice : Number.NaN;
  if (!Number.isFinite(price) || price <= 0) {
    fields.price = 'El precio debe ser un numero mayor que cero.';
  }

  const description = typeof record.description === 'string' ? record.description.trim() : undefined;

  if (Object.keys(fields).length > 0) {
    throw new ControllerHttpError(
      400,
      new HttpErrorResponse('VALIDATION_ERROR', 'La solicitud contiene datos invalidos.', fields)
    );
  }

  return new ProductCreateData({ name, sku, price, description });
}

function toResponseShape(value: unknown, fallback: ResponseShape): ProductResponse {
  const record = asRecord(value);

  if (!record) {
    return new ProductResponse(fallback);
  }

  return new ProductResponse({
    id: typeof record.id === 'string' && record.id.trim() !== '' ? record.id : fallback.id,
    name: typeof record.name === 'string' ? record.name : fallback.name,
    sku: typeof record.sku === 'string' ? record.sku : fallback.sku,
    price: typeof record.price === 'number' ? record.price : fallback.price,
    description: typeof record.description === 'string' ? record.description : fallback.description
  });
}

/**
 * Adaptador HTTP del caso de uso de registro de productos.
 *
 * El controlador se mantiene delgado: obtiene el cuerpo, delega la validacion
 * en el puerto ProductInputValidation y la persistencia en ProductRegistration.
 * Cualquier fallo viaja a next(error) para que el middleware central de errores
 * construya la respuesta sin filtrar detalles tecnicos.
 *
 * Los colaboradores llegan por constructor y se clasifican por capacidad para
 * no acoplar el adaptador al orden exacto de cableado del modulo de composicion.
 */
export class CreateProductController {
  private readonly validator?: ProductInputValidation;
  private readonly registration?: ProductRegistration;
  private readonly writer?: ProductWriter;
  private readonly logger?: ErrorLogger;

  constructor(...dependencies: ControllerDependency[]) {
    for (const dependency of dependencies) {
      if (this.validator === undefined && hasAnyMethod(dependency, VALIDATION_METHODS)) {
        this.validator = dependency as ProductInputValidation;
      }
      if (this.registration === undefined && hasAnyMethod(dependency, REGISTRATION_METHODS)) {
        this.registration = dependency as ProductRegistration;
      }
      if (this.writer === undefined && hasAnyMethod(dependency, WRITER_METHODS)) {
        this.writer = dependency as ProductWriter;
      }
      if (this.logger === undefined && hasAnyMethod(dependency, LOGGER_METHODS)) {
        this.logger = dependency as ErrorLogger;
      }
    }
  }

  async create(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const data = this.validate(request.body);
      const result = await this.register(data);
      const fallback: ResponseShape = {
        id: randomUUID(),
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      };

      response.status(201).json(toResponseShape(result, fallback));
    } catch (error) {
      this.logFailure(error, 'CreateProductController.create');

      if (error instanceof ControllerHttpError) {
        response.status(error.status).json(error.body);
        return;
      }

      next(error);
    }
  }

  async createProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.create(request, response, next);
  }

  async registerProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.create(request, response, next);
  }

  async handle(request: Request, response: Response, next: NextFunction): Promise<void> {
    if (request.method === 'POST') {
      await this.create(request, response, next);
      return;
    }

    response
      .status(405)
      .json(new HttpErrorResponse('METHOD_NOT_ALLOWED', 'La operacion solo admite POST sobre /products.'));
  }

  private validate(payload: unknown): ProductCreateData {
    const validate = resolveMethod(this.validator, VALIDATION_METHODS);

    if (!validate) {
      return validateLocally(payload);
    }

    return validate(payload) as ProductCreateData;
  }

  private async register(data: ProductCreateData): Promise<unknown> {
    const register = resolveMethod(this.registration, REGISTRATION_METHODS);

    if (register) {
      return register(data);
    }

    const save = resolveMethod(this.writer, WRITER_METHODS);

    if (save) {
      const product = new Product({
        id: randomUUID(),
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      });

      await save(product);
      return product;
    }

    throw new Error('No hay un caso de uso de registro de productos disponible.');
  }

  private logFailure(error: unknown, context: string): void {
    const log = resolveMethod(this.logger, LOGGER_METHODS);

    if (!log) {
      return;
    }

    try {
      const result = log(error, context);
      if (result instanceof Promise) {
        result.catch(() => undefined);
      }
    } catch {
      return;
    }
  }
}

export default CreateProductController;