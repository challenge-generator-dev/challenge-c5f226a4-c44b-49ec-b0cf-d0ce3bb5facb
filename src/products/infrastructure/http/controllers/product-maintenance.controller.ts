import { NextFunction, Request, Response } from 'express';

import { HttpErrorResponse } from '../../../domain/models/http-error-response';
import { ProductCreateData } from '../../../domain/models/product-create-data';
import { ProductResponse } from '../../../domain/models/product-response';
import { Product } from '../../../domain/models/product';
import { ErrorLogger } from '../../../domain/ports/error-logger.port';
import { ProductInputValidation } from '../../../domain/ports/product-input-validation.port';
import { ProductReader } from '../../../domain/ports/product-reader.port';
import { ProductWriter } from '../../../domain/ports/product-writer.port';

type ControllerDependency = ProductInputValidation | ProductReader | ProductWriter | ErrorLogger;

type AnyFunction = (...args: unknown[]) => unknown;

const VALIDATION_METHODS = ['validateCreate', 'validate', 'validateProduct', 'validateInput', 'execute'];
// Lectura del catalogo: el puerto ProductReader expone findAll.
const READ_METHODS = ['findAll', 'findById', 'getById', 'findOne'];
const WRITE_METHODS = [
  'save',
  'saveProduct',
  'update',
  'updateProduct',
  'upsert',
  'persist',
  'store',
  'write',
  'replace',
  'replaceProduct',
  'delete',
  'deleteProduct',
  'remove',
  'removeProduct',
  'deleteById'
];
const DELETE_METHODS = ['delete', 'deleteProduct', 'remove', 'removeProduct', 'deleteById', 'destroy'];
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

function toProduct(value: unknown): Product | null {
  if (value instanceof Product) {
    return value;
  }

  const record = asRecord(value);
  if (!record || typeof record.id !== 'string') {
    return null;
  }

  return new Product({
    id: record.id,
    name: typeof record.name === 'string' ? record.name : '',
    sku: typeof record.sku === 'string' ? record.sku : '',
    price: typeof record.price === 'number' ? record.price : 0,
    description: typeof record.description === 'string' ? record.description : undefined
  });
}

function toProductResponse(value: unknown, fallback: Product): ProductResponse {
  const record = asRecord(value);

  if (!record) {
    return new ProductResponse({
      id: fallback.id,
      name: fallback.name,
      sku: fallback.sku,
      price: fallback.price,
      description: fallback.description
    });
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
 * Adaptador HTTP de mantenimiento de productos (PUT y DELETE).
 *
 * Referencia CRUD del reto: el reemplazo valida el cuerpo con el puerto de entrada,
 * verifica existencia mediante ProductReader y persiste con ProductWriter. El borrado
 * responde 204 sin cuerpo. Los fallos se delegan al middleware con next(error).
 */
export class ProductMaintenanceController {
  private readonly validator?: ProductInputValidation;
  private readonly reader?: ProductReader;
  private readonly writer?: ProductWriter;
  private readonly logger?: ErrorLogger;

  constructor(...dependencies: ControllerDependency[]) {
    for (const dependency of dependencies) {
      if (this.validator === undefined && hasAnyMethod(dependency, VALIDATION_METHODS)) {
        this.validator = dependency as ProductInputValidation;
      }
      if (this.reader === undefined && hasAnyMethod(dependency, READ_METHODS)) {
        this.reader = dependency as ProductReader;
      }
      if (this.writer === undefined && hasAnyMethod(dependency, WRITE_METHODS)) {
        this.writer = dependency as ProductWriter;
      }
      if (this.logger === undefined && hasAnyMethod(dependency, LOGGER_METHODS)) {
        this.logger = dependency as ErrorLogger;
      }
    }
  }

  async replace(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = request.params.id;
      const data = this.validate(request.body);
      const existing = await this.findExisting(id);

      if (existing === null) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      const product = new Product({
        id: existing ? existing.id : id,
        name: data.name,
        sku: data.sku,
        price: data.price,
        description: data.description
      });

      const persisted = await this.persistReplacement(id, product);
      response.status(200).json(toProductResponse(persisted, product));
    } catch (error) {
      this.logFailure(error, 'ProductMaintenanceController.replace');

      if (error instanceof ControllerHttpError) {
        response.status(error.status).json(error.body);
        return;
      }

      next(error);
    }
  }

  async remove(request: Request, response: Response, next: NextFunction): Promise<void> {
    try {
      const id = request.params.id;
      const existing = await this.findExisting(id);

      if (existing === null) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      const deleted = await this.deleteById(id);

      if (deleted === false) {
        response
          .status(404)
          .json(new HttpErrorResponse('PRODUCT_NOT_FOUND', 'No existe un producto con id "' + id + '".'));
        return;
      }

      response.status(204).send();
    } catch (error) {
      this.logFailure(error, 'ProductMaintenanceController.remove');
      next(error);
    }
  }

  async replaceProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.replace(request, response, next);
  }

  async update(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.replace(request, response, next);
  }

  async delete(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async deleteProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async removeProduct(request: Request, response: Response, next: NextFunction): Promise<void> {
    await this.remove(request, response, next);
  }

  async handle(request: Request, response: Response, next: NextFunction): Promise<void> {
    if (request.method === 'PUT' || request.method === 'PATCH') {
      await this.replace(request, response, next);
      return;
    }

    if (request.method === 'DELETE') {
      await this.remove(request, response, next);
      return;
    }

    response
      .status(405)
      .json(new HttpErrorResponse('METHOD_NOT_ALLOWED', 'La operacion no esta soportada para este recurso.'));
  }

  private validate(payload: unknown): ProductCreateData {
    const validate = resolveMethod(this.validator, VALIDATION_METHODS);

    if (!validate) {
      return validateLocally(payload);
    }

    return validate(payload) as ProductCreateData;
  }

  private async findExisting(id: string): Promise<Product | null | undefined> {
    if (this.reader === undefined) {
      return undefined;
    }

    const collection = await this.reader.findAll();

    if (!Array.isArray(collection)) {
      return null;
    }

    const match = collection.find((item) => asRecord(item)?.id === id);
    return match === undefined ? null : toProduct(match);
  }

  private async persistReplacement(id: string, product: Product): Promise<unknown> {
    const save = resolveMethod(this.writer, [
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
    ]);

    if (!save) {
      throw new Error('No hay un puerto de escritura disponible para reemplazar productos.');
    }

    if (save.length >= 2) {
      return save(id, product);
    }

    return save(product);
  }

  private async deleteById(id: string): Promise<boolean | undefined> {
    const remove = resolveMethod(this.writer, DELETE_METHODS);

    if (!remove) {
      throw new Error('No hay un puerto de escritura disponible para eliminar productos.');
    }

    const result = await remove(id);
    return result === false ? false : true;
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

export default ProductMaintenanceController;