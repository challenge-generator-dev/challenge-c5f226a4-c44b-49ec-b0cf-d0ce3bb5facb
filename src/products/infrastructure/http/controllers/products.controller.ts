// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import type { Product } from '../../../domain/models/product';
import type { ProductCatalogQuery } from '../../../domain/ports/product-catalog-query.port';

const QUERY_METHODS = [
  'listProducts',
  'findAll',
  'execute',
  'getAll',
  'getProducts',
  'readAll',
  'read',
  'list'
];

export class ProductsController {
  constructor(private readonly productCatalogQuery: ProductCatalogQuery) {}

  async list(_request: Request, response: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  private async queryCatalog(): Promise<Product[]> {
    throw new Error('TODO(reto): queryCatalog');
  }
}