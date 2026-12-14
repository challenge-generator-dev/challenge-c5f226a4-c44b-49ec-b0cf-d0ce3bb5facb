import type { NextFunction, Request, Response } from 'express';
import { ProductCatalogService } from '../products/application/services/product-catalog.service';
import { ProductsController } from '../products/infrastructure/http/controllers/products.controller';
import { InMemoryProductRepository } from '../products/infrastructure/persistence/in-memory-product-repository';
import { CatalogUnavailableError } from '../products/domain/errors/catalog-unavailable.error';
import { ProductStorageError } from '../products/domain/errors/product-storage.error';
import { Product } from '../products/domain/models/product';
import type { ProductCatalogQuery } from '../products/domain/ports/product-catalog-query.port';
import type { ProductReader } from '../products/domain/ports/product-reader.port';
import type { ProductStore } from '../products/domain/ports/product-store.port';

function createProduct(
  id: string,
  name: string,
  sku: string,
  price: number,
  description?: string
): Product {
  return new Product({ id, name, sku, price, description });
}

async function captureError(action: () => Promise<unknown>): Promise<unknown> {
  try {
    await action();
  } catch (error) {
    return error;
  }

  throw new Error('Se esperaba que la operacion fallara.');
}

describe('ProductCatalogService', () => {
  it('lista el catalogo disponible', async () => {
    const products = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000, 'Teclado mecanico'),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const findAll = jest.fn().mockResolvedValue(products);
    const productReader = { findAll } as unknown as ProductReader;
    const service = new ProductCatalogService(productReader);

    const result = await service.listProducts();

    expect(result).toBe(products);
    expect(findAll).toHaveBeenCalledTimes(1);
  });

  it('informa una falla de lectura del catalogo', async () => {
    const storageFailure = new Error('fallo del almacenamiento');
    const findAll = jest.fn().mockRejectedValue(storageFailure);
    const productReader = { findAll } as unknown as ProductReader;
    const service = new ProductCatalogService(productReader);

    const error = await captureError(() => service.listProducts());

    expect(error).toBeInstanceOf(CatalogUnavailableError);
    expect((error as { cause?: unknown }).cause).toBe(storageFailure);
    expect(findAll).toHaveBeenCalledTimes(1);
  });
});

describe('InMemoryProductRepository', () => {
  it('representa un catalogo vacio', async () => {
    const readAll = jest.fn().mockResolvedValue([]);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    await expect(repository.findAll()).resolves.toEqual([]);
  });

  it('aisla el almacen de mutaciones externas', async () => {
    const internalProducts = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const readAll = jest.fn().mockImplementation(async () => internalProducts);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    const firstRead = await repository.findAll();
    firstRead[0].name = 'Producto alterado';
    firstRead.push(createProduct('p-3', 'Monitor', 'MON-001', 500000));

    const secondRead = await repository.findAll();

    expect(secondRead).toHaveLength(2);
    expect(secondRead[0].name).toBe('Teclado');
    expect(secondRead.map((product) => product.id)).toEqual(['p-1', 'p-2']);
  });

  it('traduce una falla del almacen en memoria', async () => {
    const storageFailure = new Error('no se pudo leer el almacen');
    const readAll = jest.fn().mockRejectedValue(storageFailure);
    const productStore = { readAll } as unknown as ProductStore;
    const repository = new InMemoryProductRepository(productStore);

    const error = await captureError(() => repository.findAll());

    expect(error).toBeInstanceOf(ProductStorageError);
    expect((error as { cause?: unknown }).cause).toBe(storageFailure);
  });
});

describe('ProductsController', () => {
  function createResponseDouble(): {
    response: Response;
    status: jest.Mock;
    json: jest.Mock;
  } {
    const json = jest.fn();
    const status = jest.fn().mockReturnValue({ json });
    const response = { status } as unknown as Response;

    return { response, status, json };
  }

  it('GET /products responde 200 con el catalogo', async () => {
    const products = [
      createProduct('p-1', 'Teclado', 'TEC-001', 120000),
      createProduct('p-2', 'Mouse', 'MOU-001', 80000)
    ];
    const listProducts = jest.fn().mockResolvedValue(products);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith(products);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET /products responde 200 con una coleccion vacia', async () => {
    const listProducts = jest.fn().mockResolvedValue([]);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(status).toHaveBeenCalledWith(200);
    expect(json).toHaveBeenCalledWith([]);
    expect(next).not.toHaveBeenCalled();
  });

  it('GET /products delega una falla de consulta', async () => {
    const originalError = new (
      CatalogUnavailableError as unknown as new () => Error
    )();
    const listProducts = jest.fn().mockRejectedValue(originalError);
    const productCatalogQuery = { listProducts } as unknown as ProductCatalogQuery;
    const controller = new ProductsController(productCatalogQuery);
    const { response, status, json } = createResponseDouble();
    const next = jest.fn();

    await controller.list({} as Request, response, next as NextFunction);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(originalError);
    expect(status).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });
});